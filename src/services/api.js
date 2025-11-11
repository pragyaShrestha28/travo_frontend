// services/api.js

// Base URLs
const BASE_ACCOUNT_URL = "http://127.0.0.1:8000/accounts";
const BASE_HOTEL_URL = "http://127.0.0.1:8000/hotels";
const BASE_TRIP_URL = "http://127.0.0.1:8000/trips";
const BASE_DASHBOARD_URL = "http://127.0.0.1:8000/dashboard";
const BASE_REVIEW_URL = "http://127.0.0.1:8000/reviews";
const BASE_ATTRACTION_URL = "http://127.0.0.1:8000/attractions";

// Auth headers
export const getAuthHeaders = () => {
  const access = localStorage.getItem("accessToken");
  const headers = { "Content-Type": "application/json" };
  if (access) headers.Authorization = `Bearer ${access}`;
  return headers;
};

const refreshAccessToken = async () => {
  const refresh = localStorage.getItem("refreshToken");
  if (!refresh) throw new Error("No refresh token");
  const resp = await fetch(`http://127.0.0.1:8000/accounts/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });
  const data = await resp.json();
  if (!resp.ok || !data.access) {
    // cleanup on failure
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    throw new Error(data?.detail || "Failed to refresh token");
  }
  localStorage.setItem("accessToken", data.access);
  return data.access;
};

const authFetch = async (url, options = {}, retry = true) => {
  const opts = { ...options, headers: { ...(options.headers || {}), ...getAuthHeaders() } };
  const res = await fetch(url, opts);
  if (res.status === 401 && retry) {
    // Try refresh
    try {
      await refreshAccessToken();
      const retryOpts = { ...options, headers: { ...(options.headers || {}), ...getAuthHeaders() } };
      return await fetch(url, retryOpts);
    } catch {
      // cleanup and return original 401
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    }
  }
  return res;
};

// Current user profile (for role)
export const getCurrentUser = async () => {
  const response = await fetch(`${BASE_ACCOUNT_URL}/me/`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) throw new Error("Failed to fetch current user");
  return response.json();
};
// ----------------- ACCOUNT -----------------
export const signupUser = async (data) => {
  const response = await fetch(`${BASE_ACCOUNT_URL}/register/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.detail || "Signup failed");
  }
  return response.json();
};

export const loginUser = async (data) => {
  const response = await fetch(`${BASE_ACCOUNT_URL}/login/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.detail || "Login failed");
  }
  const result = await response.json();

  // Save tokens
  if (result.access || result.token) {
    localStorage.setItem("accessToken", result.access || result.token);
  }
  if (result.refresh) {
    localStorage.setItem("refreshToken", result.refresh);
  }

  return result;
};

// ----------------- HOTELS -----------------
export const getHotels = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const url = query ? `${BASE_HOTEL_URL}/?${query}` : `${BASE_HOTEL_URL}/`;
  const response = await fetch(url, { headers: getAuthHeaders() });
  return response.json();
};

export const getHotelDetail = async (id) => {
  const response = await fetch(`${BASE_HOTEL_URL}/${id}/`, { headers: getAuthHeaders() });
  return response.json();
};

export const getRecommendedHotels = async () => {
  const response = await fetch(`${BASE_HOTEL_URL}/recommended/`, { headers: getAuthHeaders() });
  if (!response.ok) throw new Error("Failed to fetch recommended hotels");
  return response.json();
};

export const getPersonalizedHotels = async () => {
  const response = await authFetch(`${BASE_HOTEL_URL}/recommended/personalized/`);
  if (response.status === 401) return []; // not logged in
  if (!response.ok) throw new Error("Failed to fetch personalized hotels");
  return response.json();
};

export const getNearbyHotels = async (params) => {
  const query = new URLSearchParams(params).toString();
  const response = await fetch(`${BASE_HOTEL_URL}/nearby/?${query}`, { headers: getAuthHeaders() });
  return response.json();
};

export const createHotel = async (data) => {
  const response = await fetch(`${BASE_HOTEL_URL}/`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Failed to create hotel");
  return response.json();
};

// ----------------- ATTRACTIONS -----------------
export const getAttractions = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const url = query ? `${BASE_ATTRACTION_URL}/?${query}` : `${BASE_ATTRACTION_URL}/`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("Failed to fetch attractions");
  return response.json();
};

export const getAttractionDetail = async (id) => {
  const response = await fetch(`${BASE_ATTRACTION_URL}/${id}/`);
  if (!response.ok) throw new Error("Failed to fetch attraction");
  return response.json();
};

export const getFeaturedAttractions = async (city) => {
  const query = city ? `?city=${encodeURIComponent(city)}` : "";
  const response = await fetch(`${BASE_ATTRACTION_URL}/featured/${query}`);
  if (!response.ok) throw new Error("Failed to fetch featured attractions");
  return response.json();
};

export const createAttraction = async (data) => {
  const response = await authFetch(`${BASE_ATTRACTION_URL}/manage/`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.detail || "Failed to create attraction");
  }
  return response.json();
};

// ----------------- TRIPS -----------------
export const getTrips = async () => {
  const response = await authFetch(`${BASE_TRIP_URL}/my-trips/`);
  return response.json();
};

export const getTripDetail = async (id) => {
  const response = await authFetch(`${BASE_TRIP_URL}/my-trips/${id}/`);
  return response.json();
};

export const createTrip = async (data) => {
  const response = await authFetch(`${BASE_TRIP_URL}/my-trips/`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    let message = "Failed to create trip";
    try {
      const err = await response.json();
      if (err && typeof err === "object") {
        // Prefer non-field errors or first field error
        if (err.detail) message = err.detail;
        else {
          const firstKey = Object.keys(err)[0];
          const firstVal = Array.isArray(err[firstKey]) ? err[firstKey][0] : err[firstKey];
          message = `${firstKey}: ${firstVal}`;
        }
      }
    } catch (_) {
      // ignore parse errors
    }
    throw new Error(message);
  }
  return response.json();
};

// ----------------- DASHBOARD -----------------
export const getDashboardStats = async () => {
  // Try private dashboard; fallback to public if unauthorized
  let response = await authFetch(`${BASE_DASHBOARD_URL}/`);
  if (response.status === 401) {
    response = await fetch(`${BASE_DASHBOARD_URL}/public/`);
  }
  return response.json();
};

// ----------------- REVIEWS -----------------
export const getReviews = async () => {
  const response = await fetch(`${BASE_REVIEW_URL}/my-reviews/`, { headers: getAuthHeaders() });
  return response.json();
};

export const addReview = async (data) => {
  const response = await fetch(`${BASE_REVIEW_URL}/my-reviews/`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Failed to add review");
  return response.json();
};

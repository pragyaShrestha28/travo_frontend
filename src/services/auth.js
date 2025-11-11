const BASE_URL = "http://127.0.0.1:8000";

// Signup
export const signupUser = async (username, email, password) => {
  try {
    const res = await fetch(`${BASE_URL}/accounts/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || "Signup failed");

    return data;
  } catch (err) {
    console.error("Signup error:", err.message);
    throw err;
  }
};

// Login
export const loginUser = async (username, password) => {
  try {
    const res = await fetch(`${BASE_URL}/accounts/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || "Login failed");

    // Store JWT tokens
    localStorage.setItem("accessToken", data.access);
    localStorage.setItem("refreshToken", data.refresh);

    return data;
  } catch (err) {
    console.error("Login error:", err.message);
    throw err;
  }
};

// Logout
export const logoutUser = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("role");
  localStorage.removeItem("username");
};

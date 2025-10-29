const BASE_URL = "http://localhost:5174/"; 

export const signupUser = async (data) => {
  const response = await fetch(`${BASE_URL}/signup/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errData = await response.json();
    throw new Error(errData.detail || "Signup failed");
  }

  return response.json();
};


export const loginUser = async (data) => {
  const response = await fetch(`${BASE_URL}/login/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errData = await response.json();
    throw new Error(errData.detail || "Login failed");
  }

  return response.json();
};

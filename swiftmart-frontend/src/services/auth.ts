const BASE_URL = "https://swiftmart-ecommerce.onrender.com"; // your deployed backend

export const registerUser = async (form: { name: string; email: string; password: string }) => {
  const res = await fetch(`${BASE_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });

  if (!res.ok) throw new Error((await res.json()).message || "Registration failed");
  return await res.json();
};

export const loginUser = async (form: { email: string; password: string }) => {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });

  if (!res.ok) throw new Error((await res.json()).message || "Login failed");
  return await res.json();
};

export const fetchUserProfile = async (token: string) => {
  const url = `${BASE_URL}/profile`;
  console.log("🔍 Hitting:", url); // ⬅️ Added log here to verify the request URL

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error("Failed to fetch user profile");
  return await res.json();
};

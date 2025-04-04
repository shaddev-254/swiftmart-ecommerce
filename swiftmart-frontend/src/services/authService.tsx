import axios from "axios";

// ✅ Use a default API URL with fallback
const API = process.env.NEXT_PUBLIC_API_URL || "https://swiftmart-ecommerce.onrender.com/api/auth";

// ✅ Login function
export const loginUser = async (credentials: { email: string; password: string }) => {
  try {
    // Validate input on the frontend
    if (!credentials.email || !credentials.password) {
      throw new Error("Email and password are required.");
    }

    // Send POST request to /api/auth/login
    const res = await axios.post(`${API}/login`, credentials, {
      withCredentials: true, // Include cookies or auth headers for cross-origin requests
    });

    console.log("✅ Login successful:", res.data); // Debugging log
    return res.data; // Return the server's response
  } catch (err: any) {
    console.error("❌ Login failed:", err.response?.data || err.message); // Debugging log
    return err.response?.data || { message: "Login failed. Please try again." };
  }
};

// ✅ Register function
export const registerUser = async (userData: { name: string; email: string; password: string }) => {
  try {
    const res = await axios.post(`${API}/register`, userData, {
      withCredentials: true,
    });
    return res.data;
  } catch (err: any) {
    console.error("❌ Registration failed:", err.response?.data || err.message);
    return err.response?.data || { message: "Registration failed. Please try again." };
  }
};

// ✅ Get Profile function
export const getProfile = async (token: string) => {
  try {
    const res = await axios.get(`${API}/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      withCredentials: true,
    });
    return res.data;
  } catch (err: any) {
    console.error("❌ Failed to fetch profile:", err.response?.data || err.message);
    return err.response?.data || { message: "Failed to fetch profile. Please try again." };
  }
};

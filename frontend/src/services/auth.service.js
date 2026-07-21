import { api } from "@/lib/axios.js";

export const authService = {
  login: async (credentials) => {
    // const response = await api.post("/auth/login", credentials);
    // return response.data;
    
    // MOCK:
    return new Promise((resolve) => 
      setTimeout(() => resolve({ user: { name: "John Doe", email: credentials.email }, token: "mock_jwt_token" }), 1000)
    );
  },
  
  register: async (userData) => {
    // const response = await api.post("/auth/register", userData);
    // return response.data;
    
    // MOCK:
    return new Promise((resolve) => 
      setTimeout(() => resolve({ message: "Registration successful" }), 1000)
    );
  },

  getProfile: async () => {
    // const response = await api.get("/auth/me");
    // return response.data;
    
    // MOCK:
    return new Promise((resolve) => 
      setTimeout(() => resolve({ id: 1, name: "John Doe", email: "johndoe@example.com", grade: "11th" }), 500)
    );
  },

  logout: async () => {
    // await api.post("/auth/logout");
    return Promise.resolve(true);
  }
};

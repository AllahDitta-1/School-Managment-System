// import httpClient from './httpClient'; 

// --- 1. MOCK LOGIN ---
export const login = async (credentials) => {
  console.log("Mock Login received:", credentials); 

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      
      const email = credentials?.email || ""; 
      
      if (!email) {
        reject({ response: { data: { message: "Please enter an email address." } } });
        return;
      }

      // --- FIX: USE THE ROLE PASSED FROM THE UI ---
      // If the UI sends a role, use it. Otherwise, default to 'admin'.
      const role = credentials.role || 'admin';
      
      // Generate a nice name based on the role
      const name = role.charAt(0).toUpperCase() + role.slice(1) + " User";

      console.log(`Mock API: Force logging in as [${role}] because UI selected it.`);

      const mockResponse = {
        token: "fake-jwt-token-12345",
        user: {
          id: 1,
          name: name,
          email: email,
          role: role, // <--- THIS ENSURES USER GETS THE ROLE THEY SELECTED
          avatar: "https://i.pravatar.cc/150?u=1"
        }
      };

      resolve(mockResponse);
    }, 1000);
  });
};

// ... (keep logout, sendForgotPasswordEmail, resetUserPassword exactly as they were) ...
export const logout = async () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  return true;
};

export const sendForgotPasswordEmail = async (email) => {
  console.log(`Mock: Sending reset link to ${email}`);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ message: "Reset link sent! (Check console for fake link)" });
    }, 1000);
  });
};

export const resetUserPassword = async (token, newPassword) => {
  console.log(`Mock: Resetting password for token ${token}`);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ message: "Password reset successful." });
    }, 1000);
  });
};

const authApi = {
  login,
  logout,
  sendForgotPasswordEmail,
  resetUserPassword
};

export default authApi;
// This is where React talks to PHP
const API_BASE_URL = 'http://localhost/school-backend/api'; // Change this to your actual PHP URL

export const adminApi = {
  
  // Function to fetch current settings when page loads
  getSettings: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/get_settings.php`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching settings:", error);
      throw error;
    }
  },

  // Function to update settings
  updateSettings: async (formData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/update_settings.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData), // Convert JS object to JSON string
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || 'Failed to update');
      }

      return result;
    } catch (error) {
      console.error("Error updating settings:", error);
      throw error;
    }
  }
};
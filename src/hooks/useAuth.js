// src/hooks/useAuth.js
import useAuthStore from '../store/authStore';

function useAuth() {
  const { user, token, isAuthenticated, login, logout } = useAuthStore();
  return { user, token, isAuthenticated, login, logout };
}

export default useAuth;
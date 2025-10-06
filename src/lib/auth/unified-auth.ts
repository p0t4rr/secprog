// Simplified auth system for standalone VAPT Tools
export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  tier: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Mock authentication for standalone version
export const useAuth = () => {
  // For standalone version, we'll use a simple demo user
  const demoUser: User = {
    id: 'demo-user',
    email: 'demo@vapttools.com',
    name: 'Demo User',
    role: 'admin',
    tier: 'premium'
  };

  return {
    user: demoUser,
    isAuthenticated: true,
    isLoading: false,
    getToken: () => 'demo-token-12345',
    login: async (email: string, password: string) => {
      // Mock login - always succeeds for demo
      return { success: true, user: demoUser };
    },
    logout: async () => {
      // Mock logout
      return { success: true };
    },
    register: async (email: string, password: string, name: string) => {
      // Mock register
      return { success: true, user: demoUser };
    }
  };
};

export const useUnifiedAuth = useAuth;

export const checkPermission = (user: User | null, permission: string): boolean => {
  if (!user) return false;
  
  // For demo purposes, admin role has all permissions
  if (user.role === 'admin') return true;
  
  // Add more permission logic as needed
  return false;
};

export const checkTierAccess = (user: User | null, requiredTier: string): boolean => {
  if (!user) return false;
  
  const tierHierarchy = ['free', 'basic', 'premium', 'enterprise'];
  const userTierIndex = tierHierarchy.indexOf(user.tier);
  const requiredTierIndex = tierHierarchy.indexOf(requiredTier);
  
  return userTierIndex >= requiredTierIndex;
};

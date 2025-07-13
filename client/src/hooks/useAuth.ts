import { useState } from 'react';

// Simple mock auth hook - in a real app, this would connect to your authentication system
export function useAuth() {
  const [user] = useState({
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    role: 'vendor',
  });

  return {
    user,
    isAuthenticated: true,
    isLoading: false,
  };
}
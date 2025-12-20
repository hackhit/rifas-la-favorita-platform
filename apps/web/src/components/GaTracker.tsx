import { useEffect, useState } from 'react';
import { useLocation } from '@tanstack/react-router';
import { pageview, setUserId } from '@/lib/ga';
import { useAuth } from '@/lib/auth';

export function GaTracker() {
  const location = useLocation();
  const { user } = useAuth();
  const [initialized, setInitialized] = useState(false);

  // 1. Inicialización y Page View Tracking
  useEffect(() => {
    // Evitar duplicados en modo estricto de React dev
    if (!initialized) {
        setInitialized(true);
    }
    
    // Rastrear cada cambio de URL
    pageview(location.href);
    
  }, [location.href, initialized]);

  // 2. User ID Tracking
  // Se ejecuta cuando el usuario hace login o recarga la página logueado
  useEffect(() => {
    if (user?.id) {
      setUserId(String(user.id));
    }
  }, [user]);

  return null;
}

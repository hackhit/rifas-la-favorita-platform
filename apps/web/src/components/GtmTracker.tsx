import { useEffect } from 'react';
import { useLocation } from '@tanstack/react-router';
import { pageview, identifyUser } from '@/lib/gtm';
import { useAuth } from '@/lib/auth';

export function GtmTracker() {
  const location = useLocation();
  const { user } = useAuth();

  // Track page views on route change
  useEffect(() => {
    pageview(location.href);
  }, [location.href]);

  // Identify user when logged in
  useEffect(() => {
    if (user) {
      identifyUser(String(user.id), {
        email: user.email,
        username: user.username,
        // Add more user traits if necessary, but be mindful of PII regulations
        // Using userId is generally safer than sending emails directly without hashing,
        // but depending on GTM configuration sending email might be required for Enhanced Conversions.
      });
    }
  }, [user]);

  return null;
}

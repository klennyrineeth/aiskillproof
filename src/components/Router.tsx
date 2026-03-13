import { useEffect, useState } from 'react';
import AuthPage from '../pages/AuthPage';
import Dashboard from '../pages/Dashboard';
import SkillSelection from '../pages/SkillSelection';
import TestPage from '../pages/TestPage';
import VerificationPage from '../pages/VerificationPage';
import LandingPage from '../pages/LandingPage';
import { useAuth } from '../contexts/AuthContext';

export default function Router() {
  const { user, loading } = useAuth();
  const [path, setPath] = useState(window.location.pathname);

  // Sync state with URL
  useEffect(() => {
    const handleLocationChange = () => setPath(window.location.pathname);
    
    // Override pushState to be reactive
    const originalPushState = window.history.pushState;
    window.history.pushState = function(...args) {
      originalPushState.apply(window.history, args);
      handleLocationChange();
    };

    window.addEventListener('popstate', handleLocationChange);
    
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (anchor && anchor.href.startsWith(window.location.origin)) {
        if (anchor.getAttribute('href')?.startsWith('#')) return;
        e.preventDefault();
        window.history.pushState({}, '', anchor.pathname);
      }
    };
    document.addEventListener('click', handleClick);

    return () => {
      window.history.pushState = originalPushState;
      window.removeEventListener('popstate', handleLocationChange);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  // Handle automatic redirects
  useEffect(() => {
    if (!loading && user) {
      if (path === '/' || path === '/login' || path === '/signup') {
        window.history.pushState({}, '', '/dashboard');
      }
    }
    if (!loading && !user) {
      if (path === '/dashboard' || path === '/skills' || path.startsWith('/test/')) {
        window.history.pushState({}, '', '/');
      }
    }
  }, [user, loading, path]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-blue-600"></div>
      </div>
    );
  }

  // Route Rendering
  if (path === '/') return <LandingPage />;
  if (path === '/login') return user ? <Dashboard /> : <AuthPage key="login" initialMode="login" />;
  if (path === '/signup') return user ? <Dashboard /> : <AuthPage key="signup" initialMode="signup" />;
  if (path.startsWith('/verify/')) return <VerificationPage />;

  // Protected Routes
  if (!user) return <LandingPage />;
  
  if (path === '/dashboard') return <Dashboard />;
  if (path === '/skills') return <SkillSelection />;
  if (path.startsWith('/test/')) return <TestPage />;

  return <Dashboard />;
}

import { Outlet } from 'react-router';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';

/**
 * Top-level route wrapper that provides AuthContext and LanguageContext to the
 * entire router tree. Must be placed inside the router (not above RouterProvider)
 * so that React Router Data Mode's internal React root can see the context.
 */
export default function AuthWrapper() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Outlet />
      </AuthProvider>
    </LanguageProvider>
  );
}

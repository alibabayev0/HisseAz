import { createBrowserRouter } from 'react-router';
import AuthWrapper from './AuthWrapper';
import Root from './Root';
import LandingPage from './pages/LandingPage';
import PropertiesPage from './pages/PropertiesPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import DashboardPage from './pages/DashboardPage';
import LiquidityPage from './pages/LiquidityPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
  {
    // AuthWrapper provides AuthContext to the entire router tree.
    // It must be a route component (not above RouterProvider) so that
    // React Router Data Mode's internal React root can access the context.
    path: '/',
    Component: AuthWrapper,
    children: [
      {
        // Root applies the shared Layout (header/footer) to main pages
        Component: Root,
        children: [
          { index: true, Component: LandingPage },
          { path: 'properties', Component: PropertiesPage },
          { path: 'properties/:id', Component: PropertyDetailPage },
          { path: 'dashboard', Component: DashboardPage },
          { path: 'liquidity', Component: LiquidityPage },
          { path: '*', Component: NotFound },
        ],
      },
      // Auth pages — full-screen, no Layout wrapper, but still need AuthContext
      { path: 'login', Component: LoginPage },
      { path: 'register', Component: RegisterPage },
    ],
  },
]);
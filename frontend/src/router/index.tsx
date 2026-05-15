import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../components/MainLayout';
import Home from '../pages/Home';
import Emergency from '../pages/Emergency';
import LiveTracking from '../pages/LiveTracking';
import AmbulanceDashboard from '../pages/AmbulanceDashboard';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/emergency',
        element: <Emergency />,
      },
      {
        path: '/tracking',
        element: <LiveTracking />,
      },
      {
        path: '/dashboard',
        element: <AmbulanceDashboard />,
      },
    ]
  },
]);

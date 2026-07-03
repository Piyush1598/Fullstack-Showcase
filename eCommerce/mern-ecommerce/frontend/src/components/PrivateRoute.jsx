import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// Wraps protected routes in App.jsx:
//   <Route element={<PrivateRoute />}>
//     <Route path="/checkout" element={<Checkout />} />
//   </Route>
// <Outlet /> renders whichever nested route matched; if there's no
// user, we redirect to /login instead and remember where they were
// headed via `state`, so login can send them back afterward.
const PrivateRoute = () => {
  const { userInfo } = useAuth();
  const location = useLocation();

  if (!userInfo) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;

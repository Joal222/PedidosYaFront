// src/router/ProtectedRoute.jsx
import { useContext, useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../../context/authContext';
import { useAuthModal } from '../../context/AuthModalContext';
import { string } from 'prop-types';

const ProtectedRoute = ({ role }) => {
  const { user } = useContext(AuthContext);
  const { openAuthModal } = useAuthModal();

  useEffect(() => {
    if (!user) {
      openAuthModal();
    }
  }, [user, openAuthModal]);

  if (!user) {
    // No redirigimos, solo abrimos el modal
    return null;
  }

  if (role && user.role !== role) {
    return <Navigate to="/not-authorized" />;
  }

  return <Outlet />;
};

export default ProtectedRoute;

ProtectedRoute.propTypes = {
  role: string,
};

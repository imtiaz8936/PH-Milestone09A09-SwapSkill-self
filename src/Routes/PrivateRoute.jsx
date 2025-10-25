import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext/AuthContext';
import { Navigate, useLocation } from 'react-router';
import { DotLoader } from 'react-spinners';

const PrivateRoute = ({ children }) => {

    const { user, loading } = use(AuthContext);
    const location = useLocation();

    if (loading) {
        return (
            <div className='flex justify-center items-center mt-30'>
                <DotLoader />
            </div>
        );
    }

    if (user) {
        return children;
    }

    return <Navigate state={location?.pathname} to='/auth/login'></Navigate>;
};

export default PrivateRoute;
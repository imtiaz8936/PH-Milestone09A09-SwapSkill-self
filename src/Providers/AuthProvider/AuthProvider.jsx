import React from 'react';
import { AuthContext } from '../../Contexts/AuthContext/AuthContext';

const AuthProvider = ({children}) => {
    const authInfo = {
        name: "imtiazul hoque",
    }
    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;
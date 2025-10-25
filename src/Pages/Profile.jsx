import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext/AuthContext';

const Profile = () => {

    const { user } = use(AuthContext);

    return (
        <div className='flex justify-center items-center mt-30'>
            <div className='rounded-xl shadow-xl bg-white p-6'>
                <img src={user.PhotoURL} alt="user-image" />
                <h1>Name: {user.displayName}</h1>
                <p>Email: {user.email}</p>
            </div>
        </div>
    );
};

export default Profile;
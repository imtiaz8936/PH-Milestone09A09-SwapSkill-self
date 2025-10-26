import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext/AuthContext';
import { Link } from 'react-router';

const Profile = () => {

    const { user } = use(AuthContext);
    // const [editForm, setEditForm] = useState(false);

    // const handleEditProfile = (e) =>{
    //     e.preventDefault();
    //     console.log('edit profile');
    // }

    return (
        <div className='flex flex-col justify-center items-center mt-24'>
            <h1 className='font-bold text-4xl mb-14'>Your Profile Information</h1>
            <div className='rounded-xl shadow-xl bg-white p-6 space-y-4'>
                <img src={user.photoURL} className='rounded-xl' alt="user-image" />
                <h1 className='font-bold text-xl'>Name: <span className='text-[#72777c]'>{user.displayName}</span></h1>
                <p className='font-semibold text-lg'>Email: <span className='text-[#72777c]'>{user.email}</span></p>
                <Link to='/edit-profile'><button type='submit' className="btn w-full bg-indigo-600 hover:bg-indigo-700 text-white mt-4">Edit Profile</button></Link>
            </div>
        </div>
    );
};

export default Profile;
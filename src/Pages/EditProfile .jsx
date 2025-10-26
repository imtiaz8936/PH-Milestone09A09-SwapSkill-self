import React, { useContext, useState } from "react";
import { getAuth, reload, updateProfile } from "firebase/auth";
import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { AuthContext } from "../Contexts/AuthContext/AuthContext";

const EditProfile = () => {

    const { user, setUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const auth = getAuth();

    const [name, setName] = useState(user?.displayName || "");
    const [photoURL, setPhotoURL] = useState(user?.photoURL || "");

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            await updateProfile(user, { displayName: name, photoURL });
            await reload(auth.currentUser);
            setUser(auth.currentUser);
            toast.success("Profile Edited Successfully!");
            navigate('/profile');
        } catch (err) {
            console.log(err);
            toast.error("Failed to Edit Profile");
        }
    };

    return (
        <div className='max-w-7xl mx-auto flex flex-col justify-center items-center mt-20'>
            <form onSubmit={handleUpdateProfile} className="w-[400px] mx-auto p-4 bg-white rounded-lg shadow-2xl">
                <h1 className="text-2xl font-bold text-center mt-3 mb-5">Edit Profile</h1>

                <label className="block mb-2">Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2 border rounded mb-3"
                />

                <label className="block mb-2">Photo URL</label>
                <input
                    type="text"
                    value={photoURL}
                    onChange={(e) => setPhotoURL(e.target.value)}
                    className="w-full p-2 border rounded mb-4"
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded"
                >
                    Confirm Edit
                </button>
            </form>
            <Link to='/profile'><button
                className="mt-10 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-2 rounded"
            >
                Go Back
            </button></Link>
        </div>
    );
};

export default EditProfile;

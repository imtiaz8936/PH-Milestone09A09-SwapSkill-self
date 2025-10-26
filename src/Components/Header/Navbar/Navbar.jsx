import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import './Navbar.css'
import logo from '../../../assets/logo4.png'
import { AuthContext } from '../../../Contexts/AuthContext/AuthContext';
import toast from 'react-hot-toast';
import { DotLoader } from 'react-spinners';
import { IoLogOutOutline } from 'react-icons/io5';

const Navbar = () => {

    const { user, userLogout } = use(AuthContext);
    const dummyPhotoURL = 'https://png.pngtree.com/png-vector/20240910/ourmid/pngtree-business-man-avatar-on-isolate-png-image_13805756.png'


    const handleLogout = () => {
        userLogout()
            .then(() => {
                toast.success('You Logged Out From SWAPSKILL');
            })
            .catch((error) => {
                toast.error(error);
            });
    }

    const navLinks = <>
        <NavLink to='/' className={({ isActive }) => `${isActive ? 'active-link' : ''}`}><li className='font-bold text-white text-[16px]'>Home</li></NavLink>
        <NavLink to='/profile' className={({ isActive }) => `${isActive ? 'active-link' : ''}`}><li className='font-bold text-white text-[16px]'>My Profile</li></NavLink>
        <NavLink to='/booked-skills' className={({ isActive }) => `${isActive ? 'active-link' : ''}`}><li className='font-bold text-white text-[16px]'>My Booking</li></NavLink>
    </>

    return (
        <div className='bg-[#002434]'>
            <div className="navbar max-w-7xl mx-auto">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-[#002434] rounded-box z-1 mt-3 w-30 p-2 shadow space-y-4">
                            {navLinks}
                        </ul>
                    </div>
                    <Link to='/'><img className='h-16' src={logo} alt="" /></Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 space-x-4">
                        {navLinks}
                    </ul>
                </div>
                {
                    user ?
                        <div className="navbar-end gap-4">
                            <button className="" popoverTarget="popover-1" style={{ anchorName: "--anchor-1" }}>
                                <img className='w-14 h-14 rounded-full' src={user.photoURL || dummyPhotoURL} alt="" />
                            </button>
                            <div className="dropdown menu w-52 rounded-box bg-base-100 shadow-sm space-y-3"
                                popover="auto" id="popover-1" style={{ positionAnchor: "--anchor-1" }}>
                                <div>
                                    <h2 className="text-xl font-semibold">{user.displayName}</h2>
                                    <p className="text-black text-[16px]">{user.email}</p>
                                </div>
                                <Link to='/auth/login' onClick={handleLogout} className="btn btn-primary w-2/3 text-[16px] 
                                flex flex-inline justify-start items-center">Log Out <IoLogOutOutline size={20} /></Link>
                            </div>
                            <Link to='/auth/login' onClick={handleLogout} className="btn btn-primary text-[16px]">Log Out</Link>
                        </div>
                        :
                        <div className="navbar-end gap-4">
                            <Link to='/auth/login' className="btn btn-primary text-[16px]">Log In</Link>
                            <Link to='/auth/register' className="btn btn-primary text-[16px]">Register</Link>
                        </div>
                }
            </div>
        </div>
    );
};

export default Navbar;
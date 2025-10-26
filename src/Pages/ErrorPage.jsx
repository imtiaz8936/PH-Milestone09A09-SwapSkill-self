import React from 'react';
import Navbar from '../Components/Header/Navbar/Navbar';
import Footer from '../Components/Footer/Footer';
import error_404_Img from '../assets/error-404.png'
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div>
            <title>Error | 404</title>
            <Navbar></Navbar>
            <div className='max-w-7xl mx-auto my-10 p-3 md:p-0 lg:p-0'>
                <div className='flex flex-col items-center'>
                    <img src={error_404_Img} alt="" />
                    <div className='space-y-3 mt-10 text-center'>
                        <h1 className='font-semibold text-5xl'>Oops, page not found!!!</h1>
                        <p className='text-xl text-[#7a8895]'>The page you are looking for is not available</p>
                    </div>
                </div>

                <div className='text-center mt-8 mb-20'>
                    <Link to="/" className="px-10 py-3 rounded-md bg-indigo-600 hover:bg-indigo-700" >
                        <span className="text-center text-white font-medium">Go to Home</span></Link>
                </div>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default ErrorPage;
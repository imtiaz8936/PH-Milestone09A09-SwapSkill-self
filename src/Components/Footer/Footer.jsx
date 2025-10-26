import React from "react";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import logo from '../../assets/logo4.png'
import { Link } from "react-router";

const Footer = () => {
    return (
        <footer className="w-full bg-[#002434] text-gray-300 py-12 px-6 md:px-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-gray-700 pb-10">
                {/* Logo and Description */}
                <div>
                    <Link to='/'><img className='h-16 bg-[#f5f5f5] mb-3' src={logo} alt="" /></Link>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        SkillSwap is a platform where individuals can learn, share, and
                        exchange their skills with others — empowering personal growth and
                        community connection.
                    </p>
                </div>

                {/* Contact Info */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3">
                        Contact Info
                    </h3>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <a href="#" className="hover:text-blue-500 transition duration-200">
                                Email: info@skillswap.com
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-blue-500 transition duration-200">
                                Phone: +123 456 7890
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-blue-500 transition duration-200">
                                Address: Dhaka, Bangladesh
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Social Links */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Social Links</h3>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <a href="#" className="hover:text-blue-500 transition duration-200 flex items-center gap-2">
                                <FaFacebook /> Facebook
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-blue-500 transition duration-200 flex items-center gap-2">
                                <FaLinkedin /> LinkedIn
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-blue-500 transition duration-200 flex items-center gap-2">
                                <FaGithub /> GitHub
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Privacy Policy */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Privacy Policy</h3>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <a href="#" className="hover:text-blue-500 transition duration-200">
                                Terms of Service
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-blue-500 transition duration-200">
                                Privacy Policy
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-blue-500 transition duration-200">
                                Cookie Settings
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Copyright Section */}
            <div className="text-center text-sm text-gray-500 mt-8">
                © {new Date().getFullYear()} SkillSwap. All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;

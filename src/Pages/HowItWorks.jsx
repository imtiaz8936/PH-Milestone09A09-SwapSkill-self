import React from "react";
import { FaUserPlus, FaSearch, FaHandshake, FaChalkboardTeacher } from "react-icons/fa";

const HowItWorks = () => {
    const steps = [
        {
            id: 1,
            icon: <FaUserPlus className="text-4xl text-blue-600" />,
            title: "Create an Account",
            description: "Sign up to start sharing or learning new skills. It’s fast and easy to get started!",
        },
        {
            id: 2,
            icon: <FaSearch className="text-4xl text-green-600" />,
            title: "Browse Skills",
            description: "Explore a wide range of skills offered by talented individuals near you or online.",
        },
        {
            id: 3,
            icon: <FaHandshake className="text-4xl text-yellow-500" />,
            title: "Book a Session",
            description: "Choose a skill, check availability, and book a session that fits your schedule.",
        },
        {
            id: 4,
            icon: <FaChalkboardTeacher className="text-4xl text-purple-600" />,
            title: "Start Learning",
            description: "Connect with your skill provider and start your learning journey instantly!",
        },
    ];

    return (
        <section className="w-full py-16 px-6 md:px-12">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold mb-10 text-gray-800">
                    How It Works
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step) => (
                        <div
                            key={step.id}
                            className="bg-white rounded-xl shadow-md hover:shadow-lg p-6 flex flex-col items-center text-center transition duration-300"
                        >
                            <div className="mb-4">{step.icon}</div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                {step.title}
                            </h3>
                            <p className="text-gray-600 text-sm">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;

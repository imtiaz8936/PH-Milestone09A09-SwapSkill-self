import React from "react";
import { FaStar } from "react-icons/fa";

const UsersFeedback = () => {
    const feedbacks = [
        {
            id: 1,
            name: "Emily Johnson",
            image: "https://i.postimg.cc/fRbZxX4C/user1.jpg",
            feedback:
                "SkillSwap helped me find an amazing guitar tutor nearby. The booking process was super easy and smooth!",
            rating: 5,
        },
        {
            id: 2,
            name: "Michael Lee",
            image: "https://i.postimg.cc/mDrTH9Jp/user2.jpg",
            feedback:
                "I offered my web development skills here and connected with great learners. Fantastic platform!",
            rating: 4,
        },
        {
            id: 3,
            name: "Sophia Martinez",
            image: "https://i.postimg.cc/W1Jmchks/user3.jpg",
            feedback:
                "I learned Spanish from a native speaker I found here — amazing experience, highly recommended!",
            rating: 5,
        },
    ];

    return (
        <section className="w-full py-16 px-6 md:px-12">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold mb-10 text-gray-800">
                    Users Feedback
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {feedbacks.map((user) => (
                        <div
                            key={user.id}
                            className="bg-gray-50 rounded-xl shadow-md hover:shadow-lg p-6 flex flex-col items-center text-center transition duration-300"
                        >
                            <img
                                src={user.image}
                                alt={user.name}
                                className="w-20 h-20 rounded-full object-cover mb-4 border-4 border-blue-500"
                            />
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                {user.name}
                            </h3>
                            <p className="text-gray-600 text-sm mb-4">{user.feedback}</p>

                            <div className="flex justify-center items-center gap-1 text-yellow-500">
                                {[...Array(user.rating)].map((_, index) => (
                                    <FaStar key={index} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default UsersFeedback;
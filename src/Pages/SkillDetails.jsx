import React, { use } from 'react';
import { CiStar } from 'react-icons/ci';
import { useParams } from 'react-router';


const skillsPromise = fetch('../skillSwap.json').then(res => res.json());

const SkillDetails = () => {
    const skills = use(skillsPromise);
    const {id} = useParams();
    const skill = skills.find(sk => sk.skillId === Number(id));
    // const skill = {
    //     skillName: "Beginner Guitar Lessons",
    //     providerName: "Alex Martin",
    //     providerEmail: "alex@skillswap.com",
    //     price: 20,
    //     rating: 4.8,
    //     slotsAvailable: 3,
    //     description: "Acoustic guitar classes for complete beginners.",
    //     image: "https://i.postimg.cc/example1.png",
    //     category: "Music"
    // };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-10 px-5">
            <div className="max-w-4xl w-full bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row">

                {/* Image Section */}
                <div className="md:w-1/2">
                    <img
                        src={skill.image}
                        alt={skill.skillName}
                        className="w-full h-64 md:h-full object-cover"
                    />
                </div>

                {/* Details Section */}
                <div className="md:w-1/2 p-6 flex flex-col justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">{skill.skillName}</h2>
                        <p className="text-sm text-gray-500 mb-4">Category: <span className="font-medium">{skill.category}</span></p>

                        <p className="text-gray-600 mb-4">{skill.description}</p>

                        <div className="flex items-center mb-3">
                            <CiStar className="text-yellow-400 fill-yellow-400 mr-1 w-5 h-5" />
                            <span className="text-gray-800 font-medium">{skill.rating}</span>
                        </div>

                        <p className="text-gray-700 mb-2">
                            <span className="font-semibold">Provider:</span> {skill.providerName}
                        </p>
                        <p className="text-gray-700 mb-2">
                            <span className="font-semibold">Email:</span> {skill.providerEmail}
                        </p>

                        <p className="text-gray-700 mb-2">
                            <span className="font-semibold">Slots Available:</span> {skill.slotsAvailable}
                        </p>

                        <p className="text-xl font-semibold text-indigo-600 mt-3">
                            ${skill.price} / session
                        </p>
                    </div>

                    {/* Button Section */}
                    <button className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-xl transition duration-300">
                        Book Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SkillDetails;

import React, { use } from 'react';
import { useParams } from 'react-router';
import { bookSkill } from '../Utils/LocalStorage';
import toast from 'react-hot-toast';
import { FaStar } from 'react-icons/fa';


const skillsPromise = fetch('../skillSwap.json').then(res => res.json());

const SkillDetails = () => {
    const skills = use(skillsPromise);
    const { id } = useParams();
    const skill = skills.find(sk => sk.skillId === Number(id));

    const handleBooking = () => {
        bookSkill(skill);
        toast.success(`You Successfully Booked ${skill.skillName} Skill`);
    }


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

                        <div className="flex items-center mb-2">
                            <FaStar className="text-yellow-400 fill-yellow-400 mr-1 w-4 h-4" />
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

                        
                    </div>

                    {/* Button Section */}
                    <button onClick={handleBooking} className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-xl transition duration-300">
                        Book Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SkillDetails;

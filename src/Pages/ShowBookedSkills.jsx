import React from 'react';
import { loadBookedSkills, unBookSkill } from '../Utils/LocalStorage';
import toast from 'react-hot-toast';
import { FaStar } from 'react-icons/fa';

const ShowBookedSkills = ({ skill, setBookedSkills }) => {

    const { image, skillName, category, price, rating, skillId } = skill;

    const handleUnBookSkill = () => {
        unBookSkill(skillId);
        toast.success(`You Unbooked ${skillName} Skill`);
        setBookedSkills(() => loadBookedSkills());
    }

    return (
        <div className="w-full bg-white rounded-lg shadow-md p-4 flex flex-col sm:flex-row items-center sm:items-center gap-4">
            {/* Image */}
            <div className="shrink-0">
                <img
                    src={image}
                    alt={skillName}
                    className="w-28 h-28 sm:w-32 sm:h-32 object-cover rounded-lg"
                />
            </div>

            {/* Skill info */}
            <div className="flex-1 text-center sm:text-left">
                <h2 className="text-xl font-semibold">{skillName}</h2>
                <p className="text-gray-500 text-sm mt-1">{category}</p>

                <div className="flex justify-center sm:justify-start items-center gap-2 mt-2 text-yellow-500">
                    <FaStar className="text-yellow-500" />
                    <span className="text-gray-800 font-medium">{rating}</span>
                </div>

                <p className="text-indigo-600 mt-2 font-medium">
                    ${price} / session
                </p>
            </div>

            {/* Unbook button — right side vertically centered */}
            <div className="shrink-0 self-center sm:self-auto sm:ml-auto">
                <button
                    onClick={handleUnBookSkill}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md transition duration-200"
                >
                    Unbook
                </button>
            </div>
        </div>

    );
};

export default ShowBookedSkills;
import React from 'react';
import { Link } from 'react-router';

const SkillCard = ({ skill }) => {
    const { image, skillName, rating, price, skillId } = skill;

    return (
        <div className="max-w-sm w-3xl bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            {/* Skill Image */}
            <img
                src={image}
                alt={skillName}
                className="w-full h-48 p-4 rounded-xl"
            />

            {/* Card Content */}
            <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{skillName}</h3>

                <div className="flex items-center justify-between text-gray-600 mb-3">
                    <p className="text-sm font-medium">
                        ⭐ <span className="ml-1">{rating}</span>
                    </p>
                    <p className="text-sm font-semibold">${price}</p>
                </div>

                <Link to={`/skill-details/${skillId}`}><button className="w-full bg-blue-600 text-white py-2 px-4 cursor-pointer rounded-lg font-medium hover:bg-blue-700 transition duration-300">
                    View Details
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default SkillCard;
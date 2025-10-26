import React, { use, useState } from 'react';
import { Link, useParams } from 'react-router';
import { bookSkill, loadBookedSkills } from '../Utils/LocalStorage';
import toast from 'react-hot-toast';
import { FaStar } from 'react-icons/fa';


const skillsPromise = fetch('../skillSwap.json').then(res => res.json());

const SkillDetails = () => {

    const [skillBookingForm, setSkillBookingForm] = useState(false);
    const skills = use(skillsPromise);
    const { id } = useParams();
    const skill = skills.find(sk => sk.skillId === Number(id));
    const isAddedToLocalStorage = loadBookedSkills().some(sk => sk.skillId === Number(id));
    console.log(isAddedToLocalStorage);


    const handleBooking = () => {
        bookSkill(skill);
        toast.success(`You Successfully Booked ${skill.skillName} Skill`);
    }

    const handleBookingForm = (e) => {
        e.preventDefault();
        e.target.reset();
    }


    return (
        <div className=' flex flex-col items-center'>
            <title>Skill-Details</title>
            <div className="flex items-center justify-center py-10 px-5">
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
                        <button disabled={isAddedToLocalStorage} onClick={() => setSkillBookingForm(true)} className={`mt-6 bg-indigo-600 hover:bg-indigo-700 py-2 px-4 rounded-xl transition duration-300
                            ${isAddedToLocalStorage ? 'text-black disabled:blur-[0.3px] disabled:opacity-[0.8] disabled:cursor-not-allowed' : 'text-white'}`}>
                            {isAddedToLocalStorage ? 'Booked' : 'Book Now'}
                        </button>
                    </div>
                </div>
            </div>

            {
                skillBookingForm ?
                    <div className='max-w-7xl mx-auto flex justify-center items-center mt-5 mb-20'>
                        <div className="card bg-base-100 w-[400px] max-w-sm shrink-0 shadow-2xl">
                            <h1 className='font-bold text-2xl text-center mt-5'>Complete This Form</h1>
                            <div className="card-body">
                                <form onSubmit={handleBookingForm}>
                                    <fieldset className="fieldset">
                                        <label className="label">Name</label>
                                        <input type="text" name='name' className="input w-full" placeholder="Name" />
                                        <label className="label">Email</label>
                                        <input type="email" name='email' className="input w-full" placeholder="Email" />
                                        <Link to='/booked-skills'><button type='submit' onClick={handleBooking} className="btn w-full bg-indigo-600 hover:bg-indigo-700 text-white mt-4">Confirm Booking</button></Link>
                                    </fieldset>
                                </form>
                            </div>
                        </div>
                    </div>
                    : ''
            }
        </div>

    );
};

export default SkillDetails;

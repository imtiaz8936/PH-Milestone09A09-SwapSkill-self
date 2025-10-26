import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import { loadBookedSkills } from "../Utils/LocalStorage";
import ShowBookedSkills from "./ShowBookedSkills";

const BookedSkill = () => {

  const [bookedSkills, setBookedSkills] = useState(() => loadBookedSkills());

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-2 lg:px-0">
      <title>Booked-Skills</title>
      <div className='text-center mt-10 mb-20'>
        <h1 className='font-bold text-5xl mb-4'>Your Booked Skills</h1>
        <p className='text-[#939fa9] text-xl px-3 md:px-0 lg:px-0'>Explore All Trending Skills on the SwapSkill developed by us</p>
      </div>

      <div className="space-y-6">
        {
          bookedSkills.length ?
            bookedSkills.map(skill => <ShowBookedSkills key={skill.skillId} skill={skill}
              setBookedSkills={setBookedSkills}></ShowBookedSkills>)
            :
            <div className='text-center mt-24 mb-36'>
              <p className='text-[#939fa9] font-bold text-5xl'>No Booking Done Yet</p>
            </div>
        }
      </div>
    </div>
  );
};

export default BookedSkill;

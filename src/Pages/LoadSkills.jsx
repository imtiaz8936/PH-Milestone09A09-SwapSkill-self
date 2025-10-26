import React, { use } from 'react';
import SkillCard from './SkillCard';

const skillsPromise = fetch('../skillSwap.json').then(res => res.json());


const LoadSkills = () => {
    const skills = use(skillsPromise);
    console.log(skills)
    return (
        <div className='max-w-7xl mx-auto px-4 md:px-4 lg:px-0'>
            <div className='text-center my-20'>
                <h1 className='font-bold text-5xl mb-4'>Explore Popular Skills</h1>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center'>
                {
                    skills.map(skill => <SkillCard key={skill.skillId}
                        skill={skill}></SkillCard>)
                }
            </div>
        </div>
    );
};

export default LoadSkills;
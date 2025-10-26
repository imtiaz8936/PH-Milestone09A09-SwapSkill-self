import React from 'react';
import LoadSkills from './LoadSkills';
import SwiperSlider from '../Components/Banner/SwiperSlider';
import HowItWorks from './HowItWorks';
import UsersFeedback from './UsersFeedback';

const Home = () => {
    return (
        <div>
            <title>Home</title>
            <SwiperSlider></SwiperSlider>
            <HowItWorks></HowItWorks>
            <LoadSkills></LoadSkills>
            <UsersFeedback></UsersFeedback>
        </div>
    );
};

export default Home;
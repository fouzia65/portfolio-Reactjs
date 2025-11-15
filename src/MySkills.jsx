import React from 'react';
import { skillsInfo } from './constant';
import Card from './Card';

const MySkills = () => {
    console.log(skillsInfo)
    return (
        <div className='min-h-screen '>
            <div>
                <h1 className='text-4xl font-bold text-[#31d8ca]  text-center underline decoration-[#31d8ca]'>My Skills</h1>
            </div>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-4'>
                {
                    skillsInfo.map((skill, index) => <Card key={index} skill={skill} ></Card>)
                }
            </div>
        </div>
    );
};

export default MySkills;
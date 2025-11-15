import React from 'react';
import { education } from './constant';
import EduCard from './EduCard';

const Education = () => {
    return (
        <div className='min-h-screen  '>
           <div>
             <h1 className='text-4xl font-bold text-[#31d8ca]  text-center underline decoration-[#31d8ca]'>Education and qualification</h1>
           </div>
           <div className='mt-10'> 
            {
                education.map((edu, index) =><EduCard key={index} edu={edu}></EduCard> )
            }
           </div>
        </div>
    );
};

export default Education;
import React from 'react';
import { project } from './constant';
import ProjectCard from './ProjectCard';

const Project = () => {
    return (
        <div className='min-h-screen'>
            <div>
                <h1 className='text-4xl font-bold text-[#31d8ca]  text-center underline decoration-[#31d8ca]'>Featured project</h1>
            </div>
            <div className='grid md:grid-cols-2 mt-10 lg:grid-cols-3 gap-3 items-stretch'>
                {
                    project.map((pj, index) =><ProjectCard key={index} pj={pj} ></ProjectCard> )
                }
            </div>
        </div>
    );
};

export default Project;
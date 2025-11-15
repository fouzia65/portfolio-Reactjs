import React, { useState } from 'react';
import { RxCross2 } from 'react-icons/rx';

const ProjectCard = ({ pj }) => {
    const { liveLink,  Improvements,  description, technology, photo } = pj
    const [selectedProject, setSelectedProject] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const handleViewDetails = (project) => {
        setSelectedProject(project);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setSelectedProject(null);
        setIsModalOpen(false);
    };
    return (
        <div>
            <div className='bg-gray-800 p-6 flex flex-col rounded-2xl flex-grow'>
                <div>
                    <img className='w-[100%]' src={photo} alt="" />
                </div>
                <div>
                    <div className='grid grid-cols-4 gap-2'>
                        {
                            technology.map(tech => <button className='btn bg-[#31d8ca]'>{tech}</button>)
                        }
                    </div>
                    <p>{description}</p>
                </div>
                <div className='mt-2 space-x-2'>
                    <a href={liveLink} className="mt-3 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"> Live link</a>
                    <button
                        onClick={() => handleViewDetails(pj)}
                        className="mt-3 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                        View Details
                    </button>
                </div>

            </div>

            {/* for modal  */}
            {isModalOpen && selectedProject && (
                <div className=" fixed z-200 inset-0 flex items-center  justify-center bg-black/40 bg-opacity-50">
                    <div className="bg-white  p-6 rounded-lg shadow-lg md:w-[60%] lg:w-[50%] ">
                        <div className='flex justify-around items-center text-center'>
                            <h2 className="text-2xl text-black font-bold mb-4">
                                {selectedProject.name}
                            </h2>
                            <button
                                onClick={closeModal}
                                className=" px-4 py-2   rounded "
                            >
                                <RxCross2 style={{ color: "red", fontSize: "30px" }} />
                            </button>

                        </div>
                        <img src={selectedProject.photo} alt="" />
                        <p className="text-gray-700">{selectedProject.description}</p>
                        <p className='mt-3 space-x-2 space-y-2'>
                            <span className='font-bold  text-gray-700'>Technology</span>
                            
                            {
                               ( selectedProject.technology).map(tech => <span className='text-gray-700'>{tech}, </span>)
                            }
                        </p>
                        
                       <div className='flex'>
                         <span className='font-bold text-gray-700'>Challenges:</span>
                        {(selectedProject.challenges).map(ch => <span className='text-gray-700 '>{ch}, </span> )}
                       </div>
                       <div >
                        <span className='font-bold  text-gray-700'>Potential improvement :</span>
                        {(selectedProject.Improvements).map(imp => <span className='text-gray-700 w-fit '>{imp}</span>)}
                       </div>
                       <div className='flex gap-2 text-black'>
                        <a className="mt-3 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600" href={selectedProject.liveLink}>live link</a>
                        <a className="mt-3 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600" href={selectedProject.github}> Github</a>
                       </div>


                    </div>
                </div>
            )}
        </div>
    );
};

export default ProjectCard;
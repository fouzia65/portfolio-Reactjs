import React from 'react';

const Card = ({skill}) => {
    const {title, skills} = skill
    return (
        <div className='h-[100%] px-2 mt-10'>
            <div className='bg-gray-800 rounded-2xl p-6 w-[100%] h-[100%]'> 
                <h1 className='text-2xl'>{title}</h1>
                <hr  className='my-4' />
                <ul className=' grid grid-cols-3 gap-3 '>
                    {
                       skills.map(sk => <>
                       <div className='flex items-center rounded-2xl gap-1 p-3 bg-gray-700'>
                        <h2>{sk.name}</h2>
                        <img className='w-10' src={sk.logo} alt="" />
                       </div>
                       </>) 
                    }
                </ul>
            </div>
        </div>
    );
};

export default Card;
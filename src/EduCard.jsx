import React from 'react';

const EduCard = ({edu}) => {
   const {description,  endingYear, startingYear, point, status, collage, title} = edu
    return (
        <div>
            <div className='py-4 px-6 bg-gray-800 m-4 rounded-3xl'>
                <h1 className='text-2xl font-bold text-[#31d8ca]'>{title}</h1>
                <p className='font-bold'>{collage}</p>
                <p>{status}</p>
                <p className='text-[#31d8ca]'>{startingYear}-{endingYear}</p>
                <p>CGPA : <span className='font-bold'>{point}</span></p>
                <p>{description}</p>
            </div>
        </div>
    );
};

export default EduCard;
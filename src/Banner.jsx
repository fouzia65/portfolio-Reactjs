import React from 'react';
import fouzia from '../src/assets/SAVE_20250808_243652.jpg'
import { IoLogoGithub } from 'react-icons/io';
import { AiOutlineLinkedin } from 'react-icons/ai';
import { CiMail } from 'react-icons/ci';
import { TypeAnimation } from 'react-type-animation';


const Banner = () => {
    return (
        <div className='min-h-screen pt-12'>
            <div className='flex flex-col-reverse md:flex-row  justify-around ' >

                <div className='flex flex-col text-center  w-[100%] md:text-start justify-center px-10  ml-6  md:w-[50%]  '>
                    <p className='md:text-3xl font-bold'>Hello, It's me 👋</p>
                    <h1 className='text-3xl md:text-5xl font-bold mt-4'>Fouzia Rahman</h1>
                    <div className=' md:flex gap-2  md:items-center mb-4 mt-2 '>
                        <p className='md:text-xl text-gray-500'>MERN stack developer | </p>
                        <div className='flex items-center justify-center gap-4 '>

                        <a href="https://github.com/fouzia65"><IoLogoGithub size={25} /></a>
                        <a href="https://www.linkedin.com/in/fouzia-rahman7/"><AiOutlineLinkedin size={25} /></a>
                        <a href="mailto:fouziarahman64@gmail.com"><CiMail size={25} /></a>
                        </div>
                    </div>
                    <div>
                        <p className='md:text-3xl '>I am a student of computer science and engineering <br /> who is Passionate in    <TypeAnimation
                            preRenderFirstString={true}
                            sequence={[
                                500,
                                ' Development', // initially rendered starting point
                                1000,
                                ' Programming',
                                1000,
                                ' Problem solving',
                                500,
                            ]}
                            speed={50}
                              style={{ color : ['#31d8ca'] }}
                            repeat={Infinity}
                        /> </p>

                    <button className='text-2xl mt-4  btn bg-[#31d8ca]'><a href="https://drive.google.com/file/d/1ySiLCO-3JeBnr_-ovk5mjm5aq65Iz6tT/view?usp=sharing">view CV</a></button>
                    </div>
                </div>
                <div className='w-[50%] md:flex md:justify-center md:items-center mx-auto'>
                    <img src={fouzia} className='w-[100%] md:w-[50%] md:h-[80%]  border-4 drop-shadow-md border-[#31d8ca] rounded-[50%]' alt="" />
                </div>
            </div>
        </div>
    );
};

export default Banner;
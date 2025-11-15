import React from 'react';
import { AiOutlineLinkedin } from 'react-icons/ai';
import { CiMail } from 'react-icons/ci';
import { IoLogoGithub } from 'react-icons/io';

const Footer = () => {
    return (
        <div className='flex flex-col text-center items-center'>
            <div >
                <div>
                       <h1>Fouzia Rahman</h1>
                <p>Providing reliable web services since 2025</p>
                </div>
                <div className='flex  gap-3 w-fit mx-auto mt-4'>
                    <a href="https://github.com/fouzia65"><IoLogoGithub size={25} /></a>
                    <a href="https://www.linkedin.com/in/fouzia-rahman7/"><AiOutlineLinkedin size={25} /></a>
                    <a href="mailto:fouziarahman64@gmail.com"><CiMail size={25} /></a>
                </div>
            </div>
        </div>
    );
};

export default Footer;
import React from 'react';

const AboutMe = () => {
    const skill = ['Creative Thinker', 'Lifelong Learner', 'Detail-Oriented', 'Problem Solver']
    return (
        <div className='min-h-screen '>
            <section id='About'>
                <div >
                    <h1 className='text-4xl font-bold text-[#31d8ca]  text-center underline decoration-[#31d8ca]'>About me </h1>
                    <div className='grid md:grid-cols-2 text-xl mt-16 p-8'>
                        <div>
                            <h1 className=' text-2xl mb-3 text-[#31d8ca] font-bold'>My story</h1>
                            <p>I am a MERN Stack Developer who embarked on my programming journey in December 2024. Since my diploma, I have built a strong foundation in HTML, CSS, and the basics of programming, which has fueled my passion for full-stack development and modern web technologies.  translate it in bangla</p>
                            <p>Since then, I’ve immersed myself in full-stack web development, constantly exploring the latest technologies and frameworks. I love building intuitive interfaces, solving tricky logic problems, and creating applications that feel delightful to use. Whether it's crafting responsive UIs or designing backend APIs, I find joy in every line of clean, purposeful code.</p>
                            <p>Besides coding, I also enjoy photography and drawing.</p>
                        </div>
                        <div>
                            <div>
                                <h1 className=' text-2xl mb-3 text-[#31d8ca] font-bold'>Quick fact</h1>
                                <ol start='1'>
                                    <li>Started coding in 2024 — still as excited as day one!</li>
                                    <li>Most comfortable with React, Node.js & MongoDB.</li>
                                    <li>Lover of minimalist UI and meaningful UX.</li>
                                    <li>Currently learning Next.js</li>
                                </ol>
                            </div>
                            <div>
                                <h1 className=' text-2xl my-3 text-[#31d8ca] font-bold'>Core Traits</h1>
                                {
                                    skill.map((s, index )=> <button className='mr-2 bg-[#31d8ca] mb-2 rounded-2xl px-3' key={index} >{s}</button>)
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutMe;
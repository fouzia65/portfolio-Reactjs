import React from 'react';
import mail from '../src/assets/mail2.png'
import phone from '../src/assets/telephone.png'

const ContactPage = () => {
    return (
        <div className='min-h-screen  '>
            <h1 className='text-4xl font-bold text-[#31d8ca]  text-center underline decoration-[#31d8ca]'>Contact me </h1>
            <div className='grid  md:grid-cols-2'>
                <div className='space-y-3 py-6 flex flex-col justify-center items-center'>
                    <div className='flex bg-gray-900 border-2 rounded-2xl w-[80%] border-white items-center p-3 gap-2'>
                        <img className='w-[6%]' src={mail} alt="" />
                        <div >
                            <p className='text-gray-500'>Email</p>
                            <p>fouziarahman64@gmail.com</p>
                        </div>
                    </div>
                    <div className='flex bg-gray-900 border-2 rounded-2xl w-[80%] border-white items-center p-3 gap-2'>
                        <img className='w-[6%]' src={phone} alt="" />
                        <div>
                            <p className='text-gray-500'>phone</p>
                            <p>+88 01758961291</p>
                        </div>
                    </div>
                    <p className='text-gray-500'>Got a project? A question? Or just want to say hello? I'm available for <br /> new opportunities and  would love to hear from you. Let's talk.</p>
                </div>


                <div className="  mt-10 ">
                  
                    <form  className="space-y-4">
                        {/* Name */}
                        <div>
                            
                            <input
                                type="text"
                                name="name"
                            
                                className="w-full p-2 border bg-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter your name"
                                required
                            />
                        </div>

                        {/* Email */}
                        <div>
                           
                            <input
                                type="email"
                                name="email"
                               
                                className="w-full p-2 border bg-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        {/* Message */}
                        <div>
                           
                            <textarea
                                name="message"
                               
                                rows="4"
                                className="w-full bg-gray-900 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Write your message here"
                                required
                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
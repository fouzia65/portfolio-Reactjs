import React, { useEffect, useState } from 'react';
import { FiAlignJustify, FiX } from 'react-icons/fi';
import Banner from './Banner';
import AboutMe from './AboutMe';
import MySkills from './MySkills';
import Education from './Education';
import ContactPage from './ContactPage';
import Project from './Project';

const Navbar = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // ✅ Select all sections you want to animate
    const sections = document.querySelectorAll(".scrollEffect");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          } else {
            entry.target.classList.remove("show");
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const link = (
    <>
      <li onClick={() => setShow(false)}>
        <a href="#home" className="hover:bg-[#31d8ca] hover:text-black px-3">Home</a>
      </li>
      <li onClick={() => setShow(false)}>
        <a href="#About" className="hover:bg-[#31d8ca] hover:text-black px-3">About</a>
      </li>
      <li onClick={() => setShow(false)}>
        <a href="#Skill" className="hover:bg-[#31d8ca] hover:text-black px-3">Skill</a>
      </li>
      <li onClick={() => setShow(false)}>
        <a href="#Education" className="hover:bg-[#31d8ca] hover:text-black px-3">Education</a>
      </li>
      <li onClick={() => setShow(false)}>
        <a href="#Project" className="hover:bg-[#31d8ca] hover:text-black px-3">Project</a>
      </li>
    </>
  );

  return (
    <div>
      {/* Navbar */}
      <div className="min-w-screen bg-black/40 py-4 items-center fixed w-full z-50">
        <div className="flex justify-around items-center">
          <h1 className="text-3xl font-bold">Fouzia</h1>
          <ul className="gap-6 hidden cursor-pointer px-10 text-2xl lg:flex rounded-2xl">
            {link}
          </ul>

          <div className="lg:hidden flex flex-col items-center justify-center">
            {show ? (
              <FiX size={40} onClick={() => setShow(false)} />
            ) : (
              <FiAlignJustify size={40} onClick={() => setShow(true)} />
            )}
            {show && (
              <div className="absolute bg-black/50 flex justify-center backdrop-blur-md w-[100%] min-h-screen top-20 p-4">
                <ul className="bg-gray-700 cursor-pointer text-white rounded-lg">
                  {link}
                </ul>
              </div>
            )}
          </div>

          <button className="text-2xl btn bg-[#31d8ca]">
            <a href="#contact">Contact</a>
          </button>
        </div>
      </div>

      {/* Sections */}
      <section id="home" className="pt-20 scrollEffect">
        <Banner />
      </section>
      <section id="About" className="pt-20 scrollEffect">
        <AboutMe />
      </section>
      <section id="Skill" className="pt-20 scrollEffect">
        <MySkills />
      </section>
      <section id="Education" className="pt-20 scrollEffect">
        <Education />
      </section>
      <section id="Project" className="pt-20 scrollEffect">
        <Project />
      </section>
      <section id="contact" className="pt-20 scrollEffect">
        <ContactPage />
      </section>
    </div>
  );
};

export default Navbar;

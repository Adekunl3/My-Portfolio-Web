import React from "react";

const About = () => {
  return (
    <section id="about" className="relative p-8 bg-black text-white min-h-2.5 items-center justify-center">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-orange-500"></div>
      <h2 className="text-5xl font-bold mb-6 mt-10 text-center">
        About <span className="text-purple-500">Me</span>
      </h2>
      <div className="flex flex-col md:flex-row items-center justify-center md:space-x-8">
        {/* <div className="md:w-1/3 mb-8 md:mb-0">
          <img 
            src="/3I6C7518-removebg-preview.png" // Replace with your image path
            alt="Profile"
            className="w-full"
          />
        </div> */}
        <div className="p-4 md:w-2/3 text-xl leading-relaxed">
          <p>
          I am a skilled Frontend Developer. Passionate about Growth and Development. 
          Throughout my career, I've had the opportunity to work with notable organizations, 
          contributing to their success and growth. Some of my work remains confidential due to privacy agreements.
          </p>
          <p className="mt-4">
          My passion for frontend development is evident not only in my 
          years of experience but also in the enthusiasm 
          and dedication I bring to each project.
           Consistency is key!
          </p>
          <div className="mt-10">
            <div className="flex justify-between text-xl mb-2">
              <span>HTML & CSS</span>
              <span className="text-orange-400"></span>
            </div>
            <div className="h-2 bg-gray-800 rounded">
              <div className="h-full w-9/10 bg-orange-400 rounded"></div>
            </div>
            <div className="flex justify-between text-xl mb-2 mt-4">
              <span>React JS</span>
              <span className="text-orange-400"></span>
            </div>
            <div className="h-2 bg-gray-800 rounded">
              <div className="h-full w-4/5 bg-orange-400 rounded"></div>
            </div>
            <div className="flex justify-between text-xl mb-2 mt-4">
              <span>JavaScript</span>
              <span className="text-orange-400"></span>
            </div>
            <div className="h-2 bg-gray-800 rounded">
              <div className="h-full w-4/5 bg-orange-400 rounded"></div>
            </div>
            <div className="flex justify-between text-xl mb-2 mt-4">
              <span>Next JS</span>
              <span className="text-orange-400"></span>
            </div>
            <div className="h-2 bg-gray-800 rounded">
              <div className="h-full w-3/4 bg-orange-400 rounded"></div>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="mt-16 p-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-4xl font-bold text-purple-500">10+</p>
          <p className="text-xl">Years of Experience</p>
        </div>
        <div>
          <p className="text-4xl font-bold text-purple-500">90+</p>
          <p className="text-xl">Projects Completed</p>
        </div>
        <div>
          <p className="text-4xl font-bold text-purple-500">15+</p>
          <p className="text-xl">Happy Clients</p>
        </div>
      </div> */}
    </section>
  );
};

export default About;

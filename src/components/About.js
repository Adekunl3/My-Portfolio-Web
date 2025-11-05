import React from "react";

const About = () => {
  return (
    <section id="about" className="relative p-8 bg-black text-white min-h-2.5 items-center justify-center">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-orange-500"></div>
      <h2 className="mt-10 mb-6 text-5xl font-bold text-center">
        About <span className="text-purple-500">Me</span>
      </h2>
      <div className="flex flex-col items-center justify-center md:flex-row md:space-x-8">
        {/* <div className="mb-8 md:w-1/3 md:mb-0">
          <img 
            src="/3I6C7518-removebg-preview.png" // Replace with your image path
            alt="Profile"
            className="w-full"
          />
        </div> */}
        <div className="p-4 text-xl leading-relaxed md:w-2/3">
          <p>
          "I am a skilled Software Developer passionate about growth, innovation, and building impactful solutions. 
          Throughout my career, I have had the opportunity to collaborate with notable organizations,
           contributing to their technological advancements and overall success. While some of my work remains confidential due to privacy agreements,
           my focus has always been on delivering high-quality, scalable, and user-centric software solutions that drive value."
          </p>
          <p className="mt-4">
          My passion for software development is reflected not only in my years of experience but also in the enthusiasm and dedication I bring to every project.
           I have extensive experience building enterprise applications, ensuring they are robust, scalable, and user-friendly. 
          For me, consistency is key—delivering quality solutions that align with organizational goals while continuously striving for excellence.
          </p>
          <div className="mt-10">
            <div className="flex justify-between mb-2 text-xl">
              <span>HTML & CSS</span>
              <span className="text-orange-400"></span>
            </div>
            <div className="h-2 bg-gray-800 rounded">
              <div className="h-full bg-orange-400 rounded w-9/10"></div>
            </div>
            <div className="flex justify-between mt-4 mb-2 text-xl">
              <span>React JS</span>
              <span className="text-orange-400"></span>
            </div>
            {/* <div className="h-2 bg-gray-800 rounded">
              <div className="w-4/5 h-full bg-orange-400 rounded"></div>
            </div>
            <div className="flex justify-between mt-4 mb-2 text-xl">
              <span>JavaScript</span>
              <span className="text-orange-400"></span>
            </div> */}
            <div className="h-2 bg-gray-800 rounded">
              <div className="w-4/5 h-full bg-orange-400 rounded"></div>
            </div>
            <div className="flex justify-between mt-4 mb-2 text-xl">
              <span>Next JS</span>
              <span className="text-orange-400"></span>
            </div>
            
            <div className="h-2 bg-gray-800 rounded">
              <div className="w-3/4 h-full bg-orange-400 rounded"></div>
            </div>
           
            <div className="flex justify-between mt-4 mb-2 text-xl">
              <span>C# .NET</span>
              <span className="text-orange-400"></span>
            </div>
            
            <div className="h-2 bg-gray-800 rounded">
              <div className="w-2/3 h-full bg-orange-400 rounded"></div>
            </div>
            <div className="flex justify-between mt-4 mb-2 text-xl">
              <span>SQL</span>
              <span className="text-orange-400"></span>
            </div>
            
            <div className="h-2 bg-gray-800 rounded">
              <div className="w-2/3 h-full bg-orange-400 rounded"></div>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="grid grid-cols-1 gap-4 p-6 mt-16 text-center md:grid-cols-3">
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




    // const templateParams = {
    //   from_name: fullName,
    //   from_email: email,
    //   message,
    // };

    // emailjs.send('service_m7r43hf', 'template_2cbyga7', templateParams, 'ajsT_XXchwdejDx4P')
    //   .then((response) => {
    //     console.log('SUCCESS!', response.status, response.text);
    //     setSuccess(true);
    //     setIsSubmitting(false);
    //   }, (err) => {
    //     console.error('FAILED...', err);
    //     setError(`Failed to send your message. Error: ${err.text}`);
    //     setIsSubmitting(false);
    //   });
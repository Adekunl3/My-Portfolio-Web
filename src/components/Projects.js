import React from "react";

const services = [
  {
    id: 1,
    title: "Front-End Developer",
    description:
      "I specialize in creating responsive and dynamic web applications using the latest technologies.",
    readMoreLink: "https://github.com/Adekunl3",
    image: "/images/frontend dev.png"


  },
  {
    id: 2,
    title: "Freelance Data Analyst",
    description:
      "Proficient in Excel, SQL, and Power BI to turn data into actionable insights.",
    readMoreLink: "https://www.linkedin.com/posts/adebiyi-adekunle-581375235_datadna-datadna-builtwithzoomcharts-activity-7208449919907446784-6RZ6?utm_source=share&utm_medium=member_desktop",
    image: "/images/Dashboard Market Campaign.png"
  },
];

const works = [
  {
    id: 1,
    title: "Fidu.com",
    description: "Ecommerce Website (Work in Progress)...",
    link: "http://fidu-psi.vercel.app",
    image: "images/previewFidu.png" // Replace with the actual image path
  },
  {
    id: 2,
    title: "Jubileefarm.ng",
    description: "Agribusiness (live)...",
    link: "https://www.jubileefarm.ng",
    image: "images/jubillee.png"
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative p-8 bg-black text-white">
      <div className="mx-auto max-w-fit">
        <h1 className="text-4xl font-bold mb-8 text-center">My Services</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="p-6 border border-gray-700 rounded-lg"
            >
                <img src={service.image} alt={service.title} className="mb-4 w-full h-48 object-cover rounded-md"/>
              <h2 className="text-xl font-semibold mb-2">{service.title}</h2>
              <p className="text-gray-400 mb-4 text-xl">{service.description}</p>
              <a
                href={service.readMoreLink}
                className="text-purple-500 hover:underline"
              >
                Read More →
              </a>
            </div>
          ))}
        </div>
        <h1 className="text-4xl font-bold mt-16 mb-8 text-center">My Works</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {works.map((work) => (
            <div
              key={work.id}
              className="p-6 border border-gray-700 rounded-md"
            >
                <img src={work.image} alt={work.title} className="mb-4 w-full h-48 object-cover rounded-md"/>
              <h2 className="text-xl font-semibold mb-2">{work.title}</h2>
              <p className="text-gray-400 mb-4">{work.description}</p>
              <a href={work.link} className="text-purple-500 hover:underline">
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

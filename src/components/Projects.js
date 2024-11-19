import React from "react";

const services = [
  {
    id: 1,
    title: "Software Developer",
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
    readMoreLink: "https://www.linkedin.com/posts/adebiyi-adekunl3_datadna-datadna-builtwithzoomcharts-activity-7208449919907446784-bpTl?utm_source=share&utm_medium=member_desktop",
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
  {
    id: 3,
    title: "foodApp/Resturant",
    description: "foodApp(ongoing)...",
    link: "https://foodapp-tan.vercel.app/",
    image: "/images/foodPreview.png"
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative p-8 text-white bg-black">
      <div className="mx-auto max-w-fit">
        <h1 className="mb-8 text-4xl font-bold text-center">My Services</h1>
        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.id}
              className="p-6 border border-gray-700 rounded-lg"
            >
                <img src={service.image} alt={service.title} className="object-cover w-full h-48 mb-4 rounded-md"/>
              <h2 className="mb-2 text-xl font-semibold">{service.title}</h2>
              <p className="mb-4 text-xl text-gray-400">{service.description}</p>
              <a
                href={service.readMoreLink}
                className="text-purple-500 hover:underline"
              >
                Read More →
              </a>
            </div>
          ))}
        </div>
        <h1 className="mt-16 mb-8 text-4xl font-bold text-center">My Works</h1>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {works.map((work) => (
            <div
              key={work.id}
              className="p-6 border border-gray-700 rounded-md"
            >
                <img src={work.image} alt={work.title} className="object-cover w-full h-48 mb-4 rounded-md"/>
              <h2 className="mb-2 text-xl font-semibold">{work.title}</h2>
              <p className="mb-4 text-gray-400">{work.description}</p>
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

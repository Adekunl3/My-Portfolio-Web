import React from "react";

const services = [
  {
    id: 1,
    title: "Software Developer",
    description:
      "ERP | React | Nextjs",
    readMoreLink: "https://github.com/Adekunl3",
    image: "/images/frontend dev.png"


  },
  {
    id: 2,
    title: "Backend Developer",
    description:
      ".NET |C# | SQL",
    readMoreLink: "https://github.com/adekunleGenfinancial",
    image: "/images/Backend.png"
  },
];

const works = [
  // {
  //   id: 1,
  //   title: "Fidu.com",
  //   description: "Ecommerce Website (Live)...",
  //   link: "https://www.fidu.com.ng",
  //   image: "images/previewFidu.png" 
  // },
  {
    id: 1,
    title: "Farm Website | Order Online",
    description: "HiTech Farmers (Live)...",
    link: "https://www.hitechfarmers.ng/",
    image: "images/image.png" 
  },
  
  {
    id: 2,
    title: "ERP",
    description: "Power Enterprise ERP",
    link: "https://www.powersoft-solutions.com/",
    image: "images/ERP.png"
  },
  {
    id: 3,
    title: "foodApp/Resturant",
    description: "foodApp(ongoing)...",
    link: "https://foodapp-tan.vercel.app/",
    image: "/images/foodPreview.png"
  },
  {
    id: 3,
    title: "Investment App | Vantar",
    description: "Invest | Buy | Sell US Stock",
    link: "https://vantar.co",
    image: "/images/VantarIMG.png"
  },
  {
    id: 4,
    title: "HMO App",
    description: "PowerHMO",
    link: "http://hmo.powersoftrd.com",
    image: "/images/image copy.png"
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

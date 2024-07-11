import React from 'react';

const Home = () => {
  const handlePreview = (event) => {
    event.preventDefault();
    const resumeWindow = window.open("", "_blank");
    resumeWindow.document.write(`
      <html>
        <head>
          <style>
            body {
              margin: 0;
              padding: 0;
              overflow: hidden;
              background-color: black;
            }
            iframe {
              position: absolute;
              top: 0;
              left: 0;
              width: 100%;
              height: 100%;
              border: none;
            }
            /* Prevent text selection */
            ::selection {
              background: transparent;
            }
            /* Disable copying */
            body, iframe {
              -webkit-user-select: none;
              -moz-user-select: none;
              -ms-user-select: none;
              user-select: none;
            }
          </style>
        </head>
        <body>
          <iframe src="/AdekunleCV portfolio.pdf" frameborder="0"></iframe>
        </body>
      </html>
    `);
  };

  return (
    <section id="home" className="p-8 flex flex-col items-center justify-center text-center min-h-screen bg-black text-white">
      <div className="w-32 h-32 md:w-64 md:h-64 rounded-full overflow-hidden mb-8">
  <img src="/Ade.png" alt="Profile" className="w-full h-full object-cover" />
</div>

      <div className='ms-2'>
        <h1 className='text-4xl text-start pb-3'>Hi, welcome!</h1>
      </div>
      <h1 className="text-4xl md:text-6xl font-bold mb-4">
        I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-orange-400">Adebiyi Adekunle</span>, a passionate
        frontend developer.
      </h1>
      <p className="text-lg md:text-xl mb-8">
        I also freelance as a data analyst, leveraging opportunities in our dynamic world.
      </p>
      <div className="flex space-x-4 pt-2">
        <button className="rounded-full bg-gradient-to-r from-purple-500 to-orange-500 relative flex h-[50px] w-40 items-center justify-center font-semibold overflow-hidden text-white shadow-2x1 transition-all before:absolute before:h-0 before:w-0 before:rounded-full before:bg-slate-600 before:duration-500 before:ease-out hover:before:h-56 hover:before:w-56">
          <span className="relative z-10">
            <a href="#contact">Contact me</a>
          </span>
        </button>

        <button
          className="rounded-full bg-slate-500 relative flex h-[50px] w-40 items-center justify-center font-semibold overflow-hidden text-white shadow-2x1 transition-all before:absolute before:h-0 before:w-0 before:rounded-full before:bg-gradient-to-r from-purple-500 to-orange-500 before:duration-500 before:ease-out hover:before:h-56 hover:before:w-56"
          onClick={handlePreview}
        >
          <span className="relative z-10">My Resume</span>
        </button>
      </div>
    </section>
  );
};

export default Home;

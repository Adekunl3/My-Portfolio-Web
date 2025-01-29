import React, { useState } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 z-50 flex items-center justify-between w-full p-4 text-white bg-gray-800">
    <a href='#home'>
      <h1  className="text-2xl font-bold cursor-pointer hover:text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-orange-400">Adebiyi Adekunle 
      </h1>
      </a>
      <button
        className="block text-white md:hidden focus:outline-none"
        onClick={toggleMenu}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
        </svg>
      </button>
      <nav className="hidden space-x-4 md:flex">
        <a href="#home" className="block px-4 py-2 text-lg hover:bg-red-400 md:rounded">Home</a>
        <a href="#about" className="block px-4 py-2 text-lg hover:bg-red-400 md:rounded">About</a>
        <a href="#projects" className="block px-4 py-2 text-lg hover:bg-red-400 md:rounded">Projects</a>
        <a href="#contact" className="block px-4 py-2 text-lg hover:bg-red-400 md:rounded">Contact</a>
      </nav>
      <div
        className={`fixed top-0 left-0 h-full w-full -z-10 bg-gray-600 bg-opacity-90 text-white transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } transition-transform duration-200 ease-in- md:hidden`}
      >
        {/* <button
          className="absolute text-white top-4 right-4 focus:outline-none"
          onClick={closeMenu}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button> */}
        <div className="flex flex-col items-center justify-center h-full space-y-4">
          <a href="#home" onClick={closeMenu} className="block px-4 py-2 text-2xl transition-transform duration-300 ease-in-out transform hover:scale-105">Home</a>
          <a href="#about" onClick={closeMenu} className="block px-4 py-2 text-2xl transition-transform duration-300 ease-in-out transform hover:scale-105">About</a>
          <a href="#projects" onClick={closeMenu} className="block px-4 py-2 text-2xl transition-transform duration-300 ease-in-out transform hover:scale-105">Projects</a>
          <a href="#contact" onClick={closeMenu} className="block px-4 py-2 text-2xl transition-transform duration-300 ease-in-out transform hover:scale-105">Contact</a>
        </div>
      </div>
    </header>
  );
};

export default Header;

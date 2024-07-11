"use client"

import { useState } from 'react';
import emailjs from 'emailjs-com';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';

export default function Contact() {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const templateParams = {
      from_name: fullName,
      from_email: email,
      message,
    };

    emailjs.send('service_m7r43hf', 'template_xm565rj', templateParams, 'FapqSYZdC4mVrP9DJ')
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setSuccess(true);
        setIsSubmitting(false);
      }, (err) => {
        console.error('FAILED...', err);
        setError(`Failed to send your message. Error: ${err.text}`);
        setIsSubmitting(false);
      });
  };

  return (
    <section id="contact" className="relative p-8 min-h-screen bg-black text-white flex flex-col items-center justify-center">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-orange-500"></div>
      <div className="container mx-auto flex flex-col lg:flex-row items-center lg:items-start">
        <div className="lg:w-1/2 p-4">
          <h2 className="text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-orange-400">Let's talk</h2>
          <p className="mb-4 text-xl">
            I'm currently available to take on new projects, so feel free to send me a message about anything that you want me to work on. You can contact anytime.
          </p>
          <h1 className="text-4xl font-bold mt-16 mb-8">Contact Information</h1>
      <ul className="mb-4 space-y-2 text-xl">
        <li>
          <a href="mailto:adebiyiadekunle9@gmail.com" className="flex items-center">
            <MdEmail className="mr-2" /> adebiyiadekunle9@gmail.com
          </a>
        </li>
        <li>
          <a href="tel:+2348037963323" className="flex items-center">
            <MdPhone className="mr-2" /> +2348037963323
          </a>
        </li>
        <li>
          <span className="flex items-center">
            <MdLocationOn className="mr-2" /> Lagos, Nigeria
          </span>
        </li>
      </ul>
          <div className="flex space-x-4">
            <a href="https://www.linkedin.com/in/adebiyi-adekunle-581375235" target="_blank" rel="noopener noreferrer" className="text-blue-500">LinkedIn</a>
            <a href="https://www.instagram.com/your-profile" target="_blank" rel="noopener noreferrer" className="text-pink-500">Instagram</a>
            <a href="https://github.com/Adekunl3" target="_blank" rel="noopener noreferrer" className="text-gray-500">GitHub</a>
          </div>
        </div>
        <div className="lg:w-1/2 p-4">
          {success ? (
            <div className="text-white font-bold">
              <h2 className="text-4xl font-bold mb-4">Email Sent Successfully!</h2>
              <p>Thank you for your time. I will get back to you shortly.</p>
              <button
                onClick={() => window.location.href = '/'}
                className="rounded-full bg-slate-500 relative flex h-[50px] w-40 items-center justify-center font-semibold
                overflow-hidden  text-white shadow-2x1 transition-all before:absolute before:h-0 before:w-0
                before:rounded-full before:bg-gradient-to-r from-purple-500 to-orange-500 before:duration-500 before:ease-out hover:before:h-56
                hover:before:w-56 mt-4"
              >
               <span className='relative z-10'> Go to Homepage </span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-lg">
              {error && <div className="text-red-500">{error}</div>}
              <div className="mb-4">
                <label className="block mb-2">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-2 rounded bg-gray-900 text-white"
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block mb-2">Your Email</label>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2 rounded bg-gray-900 text-white"
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block mb-2">Write your message here</label>
                <textarea
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-2 rounded bg-gray-900 text-white"
                  rows="4"
                  placeholder="Enter your message"
                  required
                />
              </div>
              <button type="submit" className="px-6 py-2 bg-gradient-to-r from-purple-500 to-orange-500 rounded-full text-white" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Submit now'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

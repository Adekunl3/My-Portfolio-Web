import React from 'react';

const Resume = () => {
  const resumeUrl = '/AdekunleCV portfolio.pdf'; // Path to your resume file

  const handlePreview = () => {
    window.open(resumeUrl, '_blank');
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = 'resume.pdf'; // The name of the file to be downloaded
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      <button onClick={handlePreview}>Preview Resume</button>
      <button onClick={handleDownload}>Download Resume</button>
    </div>
  );
};

export default Resume;

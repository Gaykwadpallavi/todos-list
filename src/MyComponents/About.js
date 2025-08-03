import React from 'react';

const About = () => {
  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="text-center mb-3">About <span className="text-primary">Doodies</span></h2>
        <p>
          <strong>Doodies</strong> is your modern-day task manager designed to help you stay organized, focused, and productive.
          Whether you're planning your day, managing a project, or keeping track of daily habits, Doodies simplifies the process with a clean and intuitive interface.
        </p>
        <p>
          Built using the latest ReactJS technology with smooth animations and modern UI components, Doodies gives you a delightful and efficient experience.
          Your tasks are securely stored in your browser and stay updated with every action.
        </p>
        <h5 className="mt-4">🚀 Key Features:</h5>
        <ul>
          <li>Quickly add and delete tasks</li>
          <li>Beautiful responsive design (Bootstrap 5)</li>
          <li>Live updates using local storage</li>
          <li>2025-ready UI & UX</li>
        </ul>
      </div>
    </div>
  );
};

export default About;

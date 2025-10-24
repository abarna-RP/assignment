import React, { useState } from 'react';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-800 flex">
      {/* Left Empty Side */}
      <div className="w-1/2 bg-white"></div>
      
      {/* Right Side with Widgets */}
      <div className="w-1/2 p-8 space-y-6">
        <ProfileWidget />
        <GalleryWidget />
      </div>
    </div>
  );
}

// Profile Widget Component
function ProfileWidget() {
  const [activeTab, setActiveTab] = useState('about me');
  
  const tabs = ['about me', 'experiences', 'recommended'];
  
  return (
    <div className="bg-gray rounded-2xl shadow-lg p-6">
      {/* Tabs */}
      <div className="flex space-x-6 border-b border-gray-200 pb-2">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 px-1 capitalize ${
              activeTab === tab 
                ? 'text-blue-600 border-b-2 border-blue-600 font-medium' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      
      {/* Content Area - Same Place La Content Change Agum */}
      <div className="mt-4 min-h-[200px]">
        {activeTab === 'about me' && <AboutMeContent />}
        {activeTab === 'experiences' && <ExperiencesContent />}
        {activeTab === 'recommended' && <RecommendedContent />}
      </div>
    </div>
  );
}

// About Me Content
function AboutMeContent() {
  return (
    <div className="text-gray-700 leading-relaxed">
      <p className="mb-4">
        Hello! I'm Dave, your sales rep here from Salesforce. I've been working 
        at this awesome company for 3 years now.
      </p>
      <p>
        I was born and raised in Albany, NY & have been living in Santa Carla for 
        the past 10 years with my wife Tiffany and my 4 year old twin daughters- 
        Emma and Ella. Both of them are just starting school, so my calendars 
        usually blocked between 9–10 AM. This is a...
      </p>
    </div>
  );
}

// Experiences Content
function ExperiencesContent() {
  return (
    <div className="text-gray-700">
      <h3 className="font-semibold mb-2">Work Experience</h3>
      <ul className="list-disc list-inside space-y-1">
        <li>Salesforce - Sales Representative (3 years)</li>
        <li>Previous experience in customer service</li>
        <li>Sales training and certification</li>
      </ul>
    </div>
  );
}

// Recommended Content
function RecommendedContent() {
  return (
    <div className="text-gray-700">
      <h3 className="font-semibold mb-2">Recommended Products</h3>
      <ul className="list-disc list-inside space-y-1">
        <li>Sales Cloud</li>
        <li>Service Cloud</li>
        <li>Marketing Cloud</li>
        <li>Commerce Cloud</li>
      </ul>
    </div>
  );
}

// Gallery Widget Component
function GalleryWidget() {
  const [images, setImages] = useState([
    { id: 1, color: 'bg-blue-200' },
    { id: 2, color: 'bg-green-200' },
    { id: 3, color: 'bg-yellow-200' },
  ]);
  
  const addNewImage = () => {
    const colors = ['bg-red-200', 'bg-purple-200', 'bg-pink-200', 'bg-indigo-200'];
    const newImage = {
      id: images.length + 1,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
    setImages([...images, newImage]);
  };
  
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      {/* Weather Info */}
      <div className="flex justify-between items-center mb-6">
        <div className="text-3xl font-bold text-gray-800">27°C</div>
        <div className="text-right">
          <div className="text-gray-600 font-medium">Mostly cloudy</div>
          <div className="text-sm text-gray-500">8:30 PM</div>
          <div className="text-sm text-gray-500">10/22/2025</div>
        </div>
      </div>
      
      {/* Gallery Title */}
      <div className="text-lg font-semibold text-gray-800 mb-4">Gallery</div>
      
      {/* Images Grid */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {images.map(image => (
          <div 
            key={image.id} 
            className={`aspect-square rounded-lg flex items-center justify-center ${image.color} cursor-pointer hover:opacity-80 transition-opacity`}
            onClick={() => console.log(`Image ${image.id} clicked`)}
          >
            <span className="text-gray-700 font-medium">Image {image.id}</span>
          </div>
        ))}
      </div>
      
      {/* Add Image Button */}
      <button
        onClick={addNewImage}
        className="w-full py-3 bg-blue-600 text-black rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-1"
      >
        <span>+</span>
        <span>ADDIMAGE</span>
      </button>
    </div>
  );
}

export default App;
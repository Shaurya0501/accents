import React, { useState } from 'react';

const Accents = () => {
  const [text, setText] = useState('');

  return (
    <div className="min-h-screen w-full bg-gray-200">
      {/* Main container */}
      <div className="w-full max-w-[1600px] mx-auto p-8">
        {/* Header */}
        <div className="flex justify-between items-start mb-12 flex-wrap">
          <div className="flex-1 min-w-[300px]">
            <h1 className="text-6xl font-bold text-black mb-4" style={{ fontFamily: 'serif' }}>
              Accents
            </h1>
            <p className="text-lg text-gray-600 italic">
              Enter your text here.
            </p>
          </div>

          {/* Top right illustration */}
          <div className="relative flex-shrink-0 mt-8 md:mt-0">
            <div className="bg-white rounded-full w-80 h-80 flex items-center justify-center shadow-lg">
              <div className="flex space-x-4">
                {/* Person 1 */}
                <div className="bg-gray-700 rounded-2xl p-4 w-32 h-40 flex flex-col items-center justify-center relative">
                  <div className="bg-pink-300 w-12 h-12 rounded-full mb-2"></div>
                  <div className="bg-white w-16 h-8 rounded"></div>
                  <div className="bg-gray-600 w-20 h-12 rounded-b-lg mt-2"></div>
                  <div className="absolute -top-2 -right-2 bg-white rounded-full px-3 py-1 text-xs">
                    ...
                  </div>
                </div>
                {/* Person 2 */}
                <div className="bg-gray-800 rounded-2xl p-4 w-32 h-40 flex flex-col items-center justify-center">
                  <div className="bg-amber-600 w-12 h-12 rounded-full mb-2"></div>
                  <div className="bg-gray-600 w-16 h-8 rounded"></div>
                  <div className="bg-gray-700 w-20 h-12 rounded-b-lg mt-2"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex flex-col md:flex-row items-start gap-8">
          {/* Left illustration */}
          <div className="flex-shrink-0 w-full md:w-1/3">
            <div className="relative w-full h-80">
              {/* Your SVG */}
              <svg viewBox="0 0 400 300" className="w-full h-full">
                {/* Person illustrations */}
                <g>
                  <circle cx="80" cy="60" r="25" fill="#fbbf24" stroke="#000" strokeWidth="2"/>
                  <path d="M 55 45 Q 80 30 105 45" fill="#000"/>
                  <rect x="65" y="85" width="30" height="50" fill="#ea580c" rx="5"/>
                  <line x1="65" y1="100" x2="40" y2="120" stroke="#fbbf24" strokeWidth="8" strokeLinecap="round"/>
                  <line x1="95" y1="100" x2="150" y2="80" stroke="#fbbf24" strokeWidth="8" strokeLinecap="round"/>
                  <rect x="70" y="135" width="8" height="40" fill="#fff"/>
                  <rect x="82" y="135" width="8" height="40" fill="#fff"/>
                </g>
                {/* Add other persons & motion lines here */}
              </svg>
            </div>
          </div>

          {/* Text input area */}
          <div className="flex-1 w-full md:w-2/3">
            <div className="bg-gray-300 rounded-lg p-6 h-full min-h-[320px]">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Start typing here..."
                className="w-full h-full bg-transparent border-none outline-none resize-none text-lg placeholder-gray-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accents;

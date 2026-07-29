import React, { useEffect, useRef, useState, memo } from 'react';

export const DesmosCalculator = memo(({ isOpen, onClose }) => {
  const containerRef = useRef(null);
  const calculatorRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    // Check if script is already loaded
    if (window.Desmos) {
      setIsLoaded(true);
      return;
    }

    const scriptId = 'desmos-api-script';
    let script = document.getElementById(scriptId);

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      // Using the public API key. For production, a real key should be used.
      script.src = 'https://www.desmos.com/api/v1.9/calculator.js?apiKey=dcb31709b452b1cf9dc26972add0fda6';
      script.async = true;

      script.onload = () => setIsLoaded(true);
      script.onerror = () => setLoadError(true);

      document.body.appendChild(script);
    } else {
      script.addEventListener('load', () => setIsLoaded(true));
      script.addEventListener('error', () => setLoadError(true));
    }
  }, []);

  useEffect(() => {
    if (isLoaded && containerRef.current && !calculatorRef.current) {
      // Initialize only once
      calculatorRef.current = window.Desmos.GraphingCalculator(containerRef.current, {
         keypad: true,
         expressions: true,
         settingsMenu: true,
         zoomButtons: true,
         expressionsTopbar: true
      });
    }

    return () => {
      // The requirement says "When the SAT exam is submitted: Destroy the Desmos instance"
      // Since this component is unmounted unconditionally at SUBMIT state, this cleanup runs.
      if (calculatorRef.current && !document.body.contains(containerRef.current)) {
         // Attempt to gracefully destroy if API supports it, though often just dropping reference is enough.
         if (typeof calculatorRef.current.destroy === 'function') {
            calculatorRef.current.destroy();
         }
         calculatorRef.current = null;
      }
    };
  }, [isLoaded]);

  return (
    <div 
      className={`fixed top-20 right-10 w-[600px] h-[550px] bg-white rounded-lg shadow-2xl flex flex-col z-[100] border border-gray-300 transition-opacity duration-200 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      style={{ display: isOpen ? 'flex' : 'none' }} 
    >
       {/* Modal Header */}
       <div className="flex justify-between items-center bg-gray-100 px-4 py-2 border-b border-gray-300 rounded-t-lg select-none cursor-move">
          <span className="font-bold text-gray-700 font-sans text-sm tracking-wide">Desmos Graphing Calculator</span>
          <button onClick={onClose} className="text-gray-500 hover:text-black font-bold text-xl leading-none">&times;</button>
       </div>
       
       {/* Calculator Container */}
       <div className="flex-1 relative bg-white rounded-b-lg overflow-hidden">
          {loadError ? (
             <div className="flex items-center justify-center h-full text-red-600 font-semibold p-6 text-center">
                Unable to load the graphing calculator. Please refresh the page.
             </div>
          ) : !isLoaded ? (
             <div className="flex items-center justify-center h-full flex-col gap-3">
                <div className="w-8 h-8 border-4 border-gray-300 border-t-[#3155C6] rounded-full animate-spin"></div>
                <span className="text-gray-500 font-semibold">Loading Calculator...</span>
             </div>
          ) : null}
          <div ref={containerRef} className="absolute inset-0 w-full h-full" style={{ visibility: isLoaded && !loadError ? 'visible' : 'hidden' }}></div>
       </div>
    </div>
  );
});

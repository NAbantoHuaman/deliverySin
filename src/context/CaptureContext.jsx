import React, { createContext, useState, useContext } from 'react';
import gsap from 'gsap';

const CaptureContext = createContext();

export const CaptureProvider = ({ children }) => {
  const [isCaptureMode, setIsCaptureMode] = useState(false);

  const toggleCaptureMode = () => {
    setIsCaptureMode(prev => !prev);
  };

  // Inject global styles to freeze animations AND pause GSAP
  React.useEffect(() => {
    if (isCaptureMode) {
      // Pause GSAP
      gsap.globalTimeline.pause();

      const style = document.createElement('style');
      style.id = 'capture-mode-styles';
      style.innerHTML = `
        *, *::before, *::after {
          animation-play-state: paused !important;
          transition: none !important;
          scroll-behavior: auto !important;
        }
        /* Stop specific spinners or loaders if they use SVG animations */
        svg {
          animation-play-state: paused !important;
        }
      `;
      document.head.appendChild(style);
      
      return () => {
        // Resume GSAP
        gsap.globalTimeline.resume();
        
        const existingStyle = document.getElementById('capture-mode-styles');
        if (existingStyle) {
          existingStyle.remove();
        }
      };
    }
  }, [isCaptureMode]);

  return (
    <CaptureContext.Provider value={{ isCaptureMode, toggleCaptureMode }}>
      {children}
    </CaptureContext.Provider>
  );
};

export const useCaptureMode = () => {
  const context = useContext(CaptureContext);
  if (!context) {
    throw new Error('useCaptureMode must be used within a CaptureProvider');
  }
  return context;
};

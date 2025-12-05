import React from 'react';
import { Camera, CameraOff } from 'lucide-react';
import { useCaptureMode } from '../../context/CaptureContext';

const CaptureToggle = () => {
  const { isCaptureMode, toggleCaptureMode } = useCaptureMode();

  return (
    <button
      onClick={toggleCaptureMode}
      className={`fixed bottom-4 left-4 z-[9999] p-3 rounded-full shadow-xl transition-all duration-300 ${
        isCaptureMode 
          ? 'bg-red-500 text-white scale-110 ring-4 ring-red-200' 
          : 'bg-slate-900 text-white hover:bg-slate-800'
      }`}
      title={isCaptureMode ? "Desactivar Modo Captura" : "Activar Modo Captura"}
    >
      {isCaptureMode ? <CameraOff size={24} /> : <Camera size={24} />}
    </button>
  );
};

export default CaptureToggle;

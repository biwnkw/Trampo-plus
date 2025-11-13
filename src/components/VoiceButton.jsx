// src/components/VoiceButton.jsx
import React from 'react';

function VoiceButton({ isListening, onToggle }) {
  const buttonClass = isListening ? "voice-button listening" : "voice-button";
  const buttonText = isListening ? "Parar Gravação" : "Falar Resposta";
  
  return (
    <button type="button" className={buttonClass} onClick={onToggle} aria-pressed={isListening}>
      {/* O ícone original era um caractere, podemos usar um espaço para simplificar */}
      <span id="voice-icon">{isListening ? '■' : '●'}</span> 
      <span id="voice-text">{buttonText}</span>
    </button>
  );
}

export default VoiceButton; 
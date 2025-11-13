// src/components/SuccessScreen.jsx
import React from 'react';

function SuccessScreen() {
  return (
    <div className="success-card" role="alert" aria-live="assertive">
      <div className="success-icon"></div>
      <h2 className="success-title">Currículo Gerado com Sucesso!</h2>
      <p className="success-message">Seu novo currículo está pronto para ser baixado. Use-o para conquistar o emprego que você merece!</p>
      <div className="action-buttons">
        <button className="btn-primary">Baixar Currículo (PDF)</button>
        <button className="btn-secondary">Voltar ao Início</button>
      </div>
    </div>
  );
}

export default SuccessScreen; 
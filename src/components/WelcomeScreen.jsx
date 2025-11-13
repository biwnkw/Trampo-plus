export default function WelcomeScreen({ onStart }) {
  return (
    <div id="welcome-screen">
      <div className="assistant-card" role="region" aria-labelledby="welcome-heading">
        <div className="assistant-header">
          <div className="assistant-avatar">IA</div>
          <div className="assistant-info">
            <h2 id="welcome-heading">Olá! Eu sou a <span id="assistant-name">Ana</span></h2>
            <p>Sua assistente virtual do Trampo+</p>
          </div>
        </div>

        <p id="welcome-message" style={{fontSize:20, lineHeight:1.5, marginBottom:32}}>
          Vou te ajudar a criar seu currículo de forma simples e rápida. Você pode digitar suas respostas ou usar o botão de voz para falar comigo. Vamos começar?
        </p>

        <button type="button" className="btn-primary" id="start-button" onClick={onStart}>
          Começar Conversa
        </button>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import ProgressBar from "./ProgressBar";
import VoiceButton from "./VoiceButton";
import InputField from "./InputField";

/* questions array kept identical to the original */
const QUESTIONS = [
  {
    question: 'Qual é o seu nome completo?',
    help: 'Me conte seu nome completo, do jeito que você gostaria que aparecesse no currículo.',
    field: 'nome',
    placeholder: 'Ex: João da Silva Santos'
  },
  {
    question: 'Qual é o seu telefone para contato?',
    help: 'Pode incluir o DDD. Esse número será usado pelas empresas para entrar em contato com você.',
    field: 'telefone',
    placeholder: 'Ex: (11) 98765-4321'
  },
  {
    question: 'Qual é a sua data de nascimento?',
    help: 'Me conte o dia, mês e ano em que você nasceu.',
    field: 'data_nascimento',
    placeholder: 'Ex: 15/03/1968'
  },
  {
    question: 'Conte-me sobre suas experiências de trabalho',
    help: 'Onde você trabalhou? Quanto tempo ficou em cada emprego? O que você fazia? Pode falar à vontade, eu vou organizar tudo depois.',
    field: 'experiencias',
    placeholder: 'Ex: Trabalhei 15 anos como operador de máquinas na fábrica XYZ...',
    textarea: true
  },
  {
    question: 'Qual é o seu nível de escolaridade?',
    help: 'Até que série você estudou? Tem algum curso técnico ou profissionalizante?',
    field: 'escolaridade',
    placeholder: 'Ex: Ensino médio completo, curso de mecânica'
  },
  {
    question: 'Quais são suas principais habilidades?',
    help: 'O que você sabe fazer bem? Pode ser relacionado ao trabalho ou não. Por exemplo: dirigir, cozinhar, trabalhar em equipe, usar computador...',
    field: 'habilidades',
    placeholder: 'Ex: Trabalho em equipe, pontualidade, experiência com máquinas...',
    textarea: true
  }
];

export default function InterviewScreen({ onFinish, showToast }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [userData, setUserData] = useState({
    nome: '',
    telefone: '',
    data_nascimento: '',
    experiencias: '',
    escolaridade: '',
    habilidades: ''
  });
  const nextButtonRef = useRef(null);

  useEffect(() => {
    // focus on answer input when question changes
    const el = document.getElementById('answer-input');
    if (el) el.focus();
  }, [currentQuestion]);

  function updateField(field, value) {
    setUserData(prev => ({ ...prev, [field]: value }));
  }

  function handleNext() {
    const q = QUESTIONS[currentQuestion];
    const value = (q.textarea ? userData[q.field] : userData[q.field])?.trim();

    if (!value) {
      showToast('Por favor, responda a pergunta antes de continuar');
      return;
    }

    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(c => c + 1);
    } else {
      // finish interview: simulate saving to dataSdk and then call onFinish
      (async function saveAndFinish() {
        if (window.dataSdk && typeof window.dataSdk.create === 'function') {
          try {
            const recordData = {
              id: 'user_' + Date.now(),
              ...userData,
              created_at: new Date().toISOString()
            };
            const result = await window.dataSdk.create(recordData);
            if (result?.isOk) {
              setTimeout(() => onFinish(), 800);
            } else {
              showToast('Erro ao salvar dados. Tente novamente.');
            }
          } catch (e) {
            showToast('Erro ao salvar dados. Tente novamente.');
          }
        } else {
          // fallback: small delay to simulate saving
          setTimeout(() => onFinish(), 800);
        }
      })();
    }
  }

  function handleBack() {
    if (currentQuestion > 0) setCurrentQuestion(c => c - 1);
  }

  function toggleVoice() {
    if (!isListening) {
      setIsListening(true);
      setTimeout(() => {
        // fake recognition result: append placeholder text to current field
        const q = QUESTIONS[currentQuestion];
        updateField(q.field, (userData[q.field] ? userData[q.field] + ' ' : '') + 'Resposta por voz (teste)');
        setIsListening(false);
        showToast('Gravação concluída! Sua resposta foi registrada.');
      }, 3000);
    } else {
      setIsListening(false);
    }
  }

  const q = QUESTIONS[currentQuestion];
  const progress = ((currentQuestion + 1) / QUESTIONS.length) * 100;

  return (
    <div id="interview-screen" className="">
      <div className="progress-container" aria-hidden={false}>
        <div className="progress-label" id="progress-label">Pergunta {currentQuestion + 1} de {QUESTIONS.length}</div>
        <div className="progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(progress)}>
          <div className="progress-fill" id="progress-fill" style={{width: `${progress}%`}}></div>
        </div>
      </div>

      <div className="assistant-card" role="form" aria-labelledby="question-text">
        <div className="assistant-header">
          <div className="assistant-avatar">IA</div>
          <div className="assistant-info">
            <h2 id="assistant-name-interview">Ana</h2>
            <p>Assistente Virtual</p>
          </div>
        </div>

        <div className="question-section">
          <p className="question-text" id="question-text">{q.question}</p>
          <div className="question-help" id="question-help">{q.help}</div>
        </div>

        <div className="input-section">
          <label className="input-label" htmlFor="answer-input" id="input-label">Sua resposta:</label>
          <InputField
            id="answer-input"
            textarea={!!q.textarea}
            placeholder={q.placeholder}
            value={userData[q.field]}
            onChange={(v) => updateField(q.field, v)}
            ariaDescribedBy="question-help"
          />
        </div>

        <VoiceButton isListening={isListening} onToggle={toggleVoice} />

        <div className="action-buttons">
          <button type="button" className="btn-secondary" id="back-button" onClick={handleBack} disabled={currentQuestion === 0}>Voltar</button>
          <button type="button" ref={nextButtonRef} className="btn-primary" id="next-button" onClick={handleNext}>
            {currentQuestion === QUESTIONS.length - 1 ? 'Gerar Meu Currículo' : 'Próxima Pergunta'}
          </button>
        </div>
      </div>
    </div>
  );
}

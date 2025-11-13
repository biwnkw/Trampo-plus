import { useState } from "react";
import Header from "./components/Header";
import WelcomeScreen from "./components/WelcomeScreen";
import InterviewScreen from "./components/InterviewScreen";
import SuccessScreen from "./components/SuccessScreen";
import Toast from "./components/Toast";

export default function App() { // <--- Você já tinha a exportação aqui!
  const [screen, setScreen] = useState("welcome"); // 'welcome' | 'interview' | 'success'
  const [toast, setToast] = useState(null);

  function startInterview() {
    setScreen("interview");
  }

  function finishInterview() {
    setScreen("success");
  }

  function showToast(message) {
    setToast(message);
    setTimeout(() => setToast(null), 3500);
  }

  return (
    <>
      <a className="skip-link" href="#page-title">Pular para o conteúdo</a>
      <Header />
      <main>
        <div className="container">
          <h1 className="page-title" id="page-title">Vamos criar seu currículo juntos</h1>

          {screen === "welcome" && <WelcomeScreen onStart={startInterview} />}

          {screen === "interview" && (
            <InterviewScreen
              onFinish={() => {
                finishInterview();
                showToast("Currículo gerado com sucesso!");
              }}
              showToast={showToast}
            />
          )}

          {screen === "success" && <SuccessScreen />}
        </div>
      </main>

      <Toast message={toast} />
    </>
  );
}
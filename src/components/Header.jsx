// src/components/Header.jsx

export default function Header() {
  return (
    <header>
      {/* CORREÇÃO: Garantindo que o <div> container feche corretamente 
        e que o conteúdo do logo esteja DENTRO dele.
      */}
      <div
        className="container"
        style={{ display: "flex", alignItems: "center", gap: 16 }}
      >
        {/* Conteúdo do Logo DENTRO do container */}
        <div style={{ flex: 1, textAlign: "center" }}>
          <div className="logo" aria-hidden="true">
            Trampo<span className="logo-plus">+</span>
          </div>
        </div>
      </div>
    </header>
  );
}
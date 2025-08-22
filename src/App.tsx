import "./App.css";

function App() {
  return (
    <> {/* Usamos um Fragment para não adicionar divs desnecessárias ao DOM */}
      <nav>
        <ul className="nav">
          <li>
            <a href="#">
              <i className="fas fa-home"></i>
              <span>Home</span>
            </a>
          </li>
          <li>
            <a href="#">
              <i className="fas fa-info-circle"></i>
              <span>Sobre</span>
            </a>
          </li>
          <li>
            <a href="#">
              <i className="fas fa-envelope"></i>
              <span>Contato</span>
            </a>
          </li>
          <li>
            <a href="#">
              <i className="fas fa-user"></i>
              <span>Perfil</span>
            </a>
          </li>
        </ul>
      </nav>

      {/* Novo contêiner para centralizar o conteúdo principal */}
      <div className="main-content">
        <h1>Exercício: Menu de Navegação</h1>
        <main className="content">
          <h2>Bem-vindo!</h2>
          <p>Selecione uma página no menu acima.</p>
        </main>
      </div>
    </>
  );
}

export default App;
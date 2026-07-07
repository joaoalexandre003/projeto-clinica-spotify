//Atividade feita: Gerar landing Page e links/botoes para cadastro, login e vagas, ao logar ir para HomePage (utilizem o menu lateral)
//ao logar salvar e utilizar o JWT token
import './main.css';
import PostBox from '../components/postbox.js';
import { useEffect, useState } from 'react';
import PopUp from '../components/popUp.js';
import MyHeader from "../components/header.js"

function HomePage() {
  const [showPopUp, setShowPopUp] = useState(false);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const jwt = localStorage.getItem('jwtToken');
    setToken(jwt);
  }, [showPopUp]);

  const manipularLoginButton = (e) => {
    setShowPopUp(true)
  }

  const fazerLogout = () => {
    localStorage.removeItem('jwtToken');
    setToken(null);
  }

  return (
    <div className="grid-container">
      <header className="header">
        <MyHeader logedin={!!token}
          logout={fazerLogout}
          login={manipularLoginButton}></MyHeader>

      </header>
      <aside className="sidebar">
        <h3>Menu Spotify</h3>
        <button onClick={manipularLoginButton}>Login</button>
        <button onClick={() => window.location.href='/registrar'}>Cadastro</button>
        {token && <button onClick={() => window.location.href='/vagas'}>Vagas</button>}
      </aside>
      <main className="content">
        <PopUp showPopUp={showPopUp} closePopUp={() => setShowPopUp(false)}>

        </PopUp>

        {token ? (
          <>
            <PostBox title="JUJUBA" text="é doce" />
            <PostBox title="Frutas" text="prefiro chocolate" />
          </>
        ) : (
          <div>
            <h2>Bem-vindo à Rede Interna do Spotify</h2>
            <p>Faça login para ver os posts da galera e as vagas abertas.</p>
          </div>
        )}

      </main>
    </div>
  );
}

export default HomePage;
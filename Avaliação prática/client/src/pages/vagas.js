//Atividade feita: criar pagina de vagas, seguindo identidade visual do site
import React, { useState, useEffect } from 'react';
import './main.css';
import axios from 'axios';

function Vagas() {
  const [listaVagas, setListaVagas] = useState([]);

  useEffect(() => {
    const pegarVagas = async () => {
      try {
        const response = await axios.get('http://localhost:5000/vagas');
        setListaVagas(response.data);
      } catch (e) {
        console.log(e);
      }
    };
    pegarVagas();
  }, []);

  return (
    <div className="grid-container">
      <header className="header">
        <button onClick={() => window.location.href='/'}>Voltar Home</button>
      </header>
      <aside className="sidebar">Menu Lateral</aside>
      <main className="content">
        <h2>Vagas Abertas</h2>
        
        {listaVagas.map((vaga, index) => (
          <div key={index} className="post">
            <h3>{vaga.titulo}</h3>
            <p>{vaga.descricao}</p>
            <p>Salário: R$ {vaga.salario}</p>
          </div>
        ))}
      </main>
    </div>
  );
}

export default Vagas;
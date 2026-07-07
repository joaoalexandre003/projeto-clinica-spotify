//Atividade feita: Refatorar para ser a pagina inicial pós login com os posts e criar post
import './main.css';
import TextBox from './post'; 
import PostBox from './vagas'; 

function HomePage() {
    return (
      <div className="grid-container">
      <header className="header"></header>
      <aside className="sidebar">Menu Lateral</aside>
      <main className="content">
          <TextBox />
          <PostBox title="Boas-vindas!" text="Galera, essa é a nova rede social interna do Spotify! Bora conectar." />
      </main>
    </div>
    );
  }
  
  export default HomePage;
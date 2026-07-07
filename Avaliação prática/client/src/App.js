//Atividade feita : criar rotas de vagas e pagina de post
import React from "react";
import { Route, BrowserRouter, Routes } from "react-router-dom";
import HomePage from "./pages/main";
import Cadastro from "./pages/cadastro";
import Vagas from "./pages/vagas";
import Post from "./pages/vagas";


function App(){
   return(
       <BrowserRouter>
       <Routes>
           <Route  path="/" exact element = {< HomePage />}/>
           <Route  path="/registrar"  element = {< Cadastro />}/> 
           <Route  path="/vagas"  element = {< Vagas />}/>
           <Route  path="/post"  element = {< Post />}/>
           </Routes>
       </BrowserRouter>
   )
}

export default App;
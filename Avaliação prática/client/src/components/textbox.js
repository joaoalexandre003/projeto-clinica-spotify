//Atividade feita : Enviar Dados pela requisição web HTTP
import { useState } from "react";
import "./textbox.css"
import axios from "axios";

function TextBox(){
    const [textValue, setText] = useState('');
    const handleChange = (event) => {
        setText(event.target.value);
      };
    const handleSubmit = async (event) =>{
        event.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/posts', {
                texto: textValue
            }) 
        } catch (error) {
            
        }
    };
    return(
        <form onSubmit={handleSubmit}>
        <textarea className="textbox" placeholder="Digite aqui" cols={30} rows={5} value={textValue} onChange={handleChange}>
        </textarea>
        <p></p>
        <button type="submit"> Enviar</button>
        </form>
    );
}

export default TextBox;
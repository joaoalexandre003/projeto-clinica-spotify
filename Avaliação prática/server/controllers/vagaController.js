//Atividade feita: gerar controlador de vaga para ler banco e disponibilizar JSON na API
import db from '../models/index.js';

export const listarVagas = async (req, res) => {
    try {
        const vagas = await db.Vaga.findAll();
        
        console.log("Vagas carregadas do banco:", vagas);
        res.status(200).json(vagas);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensagem: "Erro ao ler as vagas do banco" });
    }
};
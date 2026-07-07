//Atividade feita: gerar controlador de post para requisições web e persistir banco
import db from '../models/index.js';

export const criarPost = async (req, res) => {
    try {
        const { titulo, texto } = req.body;

        const novoPost = await db.Post.create({
            title: titulo,
            text: texto,
            usuarioId: req.usuario.id
        });

        console.log("Post salvo no banco:", novoPost);
        res.status(201).json(novoPost);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensagem: "Erro ao salvar o post no banco" });
    }
};

export const listarPosts = async (req, res) => {
    try {
        const posts = await db.Post.findAll();
        res.status(200).json(posts);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensagem: "Erro ao buscar os posts" });
    }
};
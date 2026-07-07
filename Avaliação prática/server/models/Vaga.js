//Atividade feita: Criar Codigo de criação do banco de dados das Vagas e importar vagas do .csv 
//(OBS.: crie o banco por aqui primeiro e importe os dados no banco criado pelo seu código)
import fs from 'fs';
import readline from 'readline';

export default (sequelize, DataTypes) => {
  const Vaga = sequelize.define('Vaga', {
    titulo: {
      type: DataTypes.STRING,
      allowNull: false
    },
    descricao: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    salario: {
      type: DataTypes.STRING,
      allowNull: true
    }
  });

  // Função para ler o CSV e importar para a tabela criada
  Vaga.importarDoCSV = async (caminhoCSV) => {
    try {
      // Verifica se o arquivo CSV realmente existe antes de tentar ler
      if (!fs.existsSync(caminhoCSV)) {
        console.log(`Arquivo CSV não encontrado em: ${caminhoCSV}`);
        return;
      }

      const leitorLinhas = readline.createInterface({
        input: fs.createReadStream(caminhoCSV),
        crlfDelay: Infinity
      });

      let primeiraLinha = true;

      for await (const linha of leitorLinhas) {
        // Pula o cabeçalho do arquivo CSV (titulo,descricao,salario)
        if (primeiraLinha) {
          primeiraLinha = false;
          continue;
        }

        // Divide a linha pelas vírgulas
        const campos = linha.split(',');
        
        if (campos.length >= 2) {
          const titulo = campos[0].trim();
          const descricao = campos[1].trim();
          const salario = campos[2] ? campos[2].trim() : "Não informado";

          // Verifica se a vaga já existe para não duplicar toda vez que o servidor reiniciar
          const vagaExiste = await Vaga.findOne({ where: { titulo: titulo } });
          
          if (!vagaExiste) {
            await Vaga.create({
              titulo: titulo,
              descricao: descricao,
              salario: salario
            });
            console.log(`Vaga importada com sucesso: ${titulo}`);
          }
        }
      }
      console.log("Processo de importação de CSV concluído!");
    } catch (error) {
      console.log("Erro ao importar dados do CSV:", error);
    }
  };

  return Vaga;
};
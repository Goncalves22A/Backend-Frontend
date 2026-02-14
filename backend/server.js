const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");


const app = express();
app.use(cors());
app.use(express.json());


//
// CONEXÃO MYSQL
//
const database = mysql.createPool({
  host: "benserverplex.ddns.net",
  user: "alunos",
  password: "senhaAlunos",
  database: "web_03ta",
  connectionLimit: 10
});


//
// CREATE → cadastrar no banco
//
app.post("/produtos", (req, res) => {
  const { name, genre, platform } = req.body;


  if (!name || !genre || !platform) {
    return res.status(400).json({ mensagem: "Preencha tudo" });
  }


  const sql = `
    INSERT INTO jogos_table (name, genre, platform)
    VALUES (?, ?, ?)
  `;


  database.query(sql, [name, genre, platform], (err, result) => {
    if (err) {
      console.log("ERRO MYSQL:", err);
      return res.status(500).json({ erro: "Erro ao cadastrar" });
    }


    res.json({ mensagem: "Game cadastrado com sucesso!" });
  });
});


//
// READ → listar do banco
//
app.get("/produtos", (req, res) => {
  database.query("SELECT * FROM jogos_table", (err, results) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ erro: "Erro ao buscar" });
    }


    res.json(results);
  });
});


//
// DELETE → apagar do banco
//
app.delete("/produtos/:id", (req, res) => {
  const id = req.params.id;


  database.query(
    "DELETE FROM jogos_table WHERE id = ?",
    [id],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ erro: "Erro ao deletar" });
      }


      res.json({ mensagem: "Game deletado!" });
    }
  );
});


app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
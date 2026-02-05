const express = require('express');
const app = express();

app.use(express.json());

const usuarios = [
  { id: 1, nome: 'Arthur' },
  { id: 2, nome: 'Lucas' },
  { id: 3, nome: 'Raphael' }
];


app.get('/', (req, res) => {
  res.send('API está funcionando!');
});

app.get('/users', (req, res) => {
  res.json(usuarios);
});

app.get('/users/:id', (req, res) => {
  const id = Number(req.params.id);

  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({ mensagem: 'Usuário não encontrado' });
  }

  res.json(usuario);
});

app.post('/users', (req, res) => {
  const novoUsuario = {
    id: usuarios.length + 1,
    nome: req.body.nome
  };

  usuarios.push(novoUsuario);

  res.status(201).json(novoUsuario);
});

app.put('/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const novoNome = req.body.nome;

  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({ mensagem: 'Usuário não encontrado' });
  }

  usuario.nome = novoNome;

  res.json(usuario);
});

app.delete('/users/:id', (req, res) => {
  const id = Number(req.params.id);

  const index = usuarios.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({ mensagem: 'Usuário não encontrado' });
  }

  usuarios.splice(index, 1);

  res.json({ mensagem: 'Usuário removido com sucesso' });
});


app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});

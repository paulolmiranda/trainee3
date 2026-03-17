import express, { Request, Response } from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

interface Usuario {
  id: number;
  nome: string;
}

interface CriarUsuarioBody {
  nome: string;
}

const usuarios: Usuario[] = [
  { id: 1, nome: 'Arthur' },
  { id: 2, nome: 'Lucas' },
  { id: 3, nome: 'Raphael' }
];

app.get('/', function (req: Request, res: Response) {
  res.send('API está funcionando!');
});

app.get('/users', function (req: Request, res: Response) {
  res.json(usuarios);
});

app.get('/users/:id', function (req: Request, res: Response) {
  const id = Number(req.params.id);

  const usuario = usuarios.find(function (u) {
    return u.id === id;
  });

  if (!usuario) {
    return res.status(404).json({ mensagem: 'Usuário não encontrado' });
  }

  res.json(usuario);
});

app.post(
  '/users',
  function (
    req: Request<{}, {}, CriarUsuarioBody>,
    res: Response
  ) {
    const novoUsuario: Usuario = {
      id: usuarios.length + 1,
      nome: req.body.nome
    };

    usuarios.push(novoUsuario);

    res.status(201).json(novoUsuario);
  }
);

app.put('/users/:id', function (req: Request, res: Response) {
  const id = Number(req.params.id);
  const novoNome = req.body.nome;

  const usuario = usuarios.find(function (u) {
    return u.id === id;
  });

  if (!usuario) {
    return res.status(404).json({ mensagem: 'Usuário não encontrado' });
  }

  usuario.nome = novoNome;

  res.json(usuario);
});

app.delete('/users/:id', function (req: Request, res: Response) {
  const id = Number(req.params.id);

  const index = usuarios.findIndex(function (u) {
    return u.id === id;
  });

  if (index === -1) {
    return res.status(404).json({ mensagem: 'Usuário não encontrado' });
  }

  usuarios.splice(index, 1);

  res.json({ mensagem: 'Usuário removido com sucesso' });
});

app.listen(PORT, function () {
  console.log('Servidor rodando na porta ' + PORT);
});

import Fastify from 'fastify';

const app = Fastify({ logger: true });

const start = async () => {
    try {
        await app.listen({ port: 3000 });
    }
    catch (err) {
        app.log.error(err as Error);
        process.exit(1);
    }
}

type aluno = {
    id: number;
    nome: string;
    curso: string;
    idade: number;
    ativo: boolean;
}

let alunos = [
    {
        id: 1, nome: "Ana Silva",
        curso: "Ciência da Computação", 
        idade: 20, 
        ativo: true 
    },
    {
        id: 2,
        nome: "Bruno Souza", 
        curso: "Engenharia Civil", 
        idade: 22, 
        ativo: false 
    },
    {
        id: 3, 
        nome: "Carla Dias", 
        curso: "Design Digital", 
        idade: 21, 
        ativo: true 
    }
]

app.get('/', async (request, reply) => {
    return { hello: 'world' };
});

app.get('/alunos', async (request, reply) => {
    return alunos;
});

app.get('/alunos/:id', async (request, reply) => {
    const id = parseInt((request.params as any).id, 10);
    return alunos.find(a => a.id === id) ?? null;
});

app.delete('/alunos/:id', async (request, reply) => {
    const id = parseInt((request.params as any).id, 10);
    const index = alunos.findIndex(a => a.id === id);

    alunos = alunos.splice(index, 1);
});

app.put('/alunos/:id', async (request, reply) => {
    const id = parseInt((request.params as any).id, 10);
    const index = alunos.findIndex(a => a.id === id);

    alunos[index] = { ...alunos[index], ...(request.body as any) };
    return alunos[index];
});

app.post('/alunos', async (request, reply) => {
    const novoAluno = request.body as aluno;
    alunos.push(novoAluno);
    return novoAluno;
});

start();

import Fastify from 'fastify';
const app = Fastify({ logger: true });
const start = async () => {
    try {
        await app.listen({ port: 3000 });
    }
    catch (err) {
        app.log.error(err);
        process.exit(1);
    }
};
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
];
app.get('/', async (request, reply) => {
    return { hello: 'world' };
});
app.get('/alunos', async (request, reply) => {
    return alunos;
});
app.get('/alunos/:id', async (request, reply) => {
    const id = parseInt(request.params.id, 10);
    return alunos.find(a => a.id === id) ?? null;
});
start();
//# sourceMappingURL=index.js.map
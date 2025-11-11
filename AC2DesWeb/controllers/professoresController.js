let professores = [
    {
        id: "1",
        nome: "Prof. Carlos",
        idade: 40,
        departamento: "Matemática",
        turmas: [
            { codigo: "9A", disciplina: "MAT101", alunos: ["João", "Maria", "Pedro"] },
            { codigo: "10A", disciplina: "MAT201", alunos: ["Ana", "Luiz"] }
        ]
    },
    {
        id: "2",
        nome: "Prof. Ana",
        idade: 35,
        departamento: "História",
        turmas: [
            { codigo: "9A", disciplina: "HIS101", alunos: ["João", "Pedro"] },
            { codigo: "10B", disciplina: "HIS201", alunos: ["Maria", "Carlos", "Luiza"] }
        ]
    },
    {
        id: "3",
        nome: "Prof. João",
        idade: 50,
        departamento: "Ciências",
        turmas: [
            { codigo: "9A", disciplina: "CIE101", alunos: ["João", "Maria"] },
            { codigo: "9B", disciplina: "CIE101", alunos: ["Pedro", "Luiz"] }
        ]
    }
];

const listarProfessores = (req, res) => {
    res.json(professores);
};

const buscarProfessorPorId = (req, res) => {
    const { id } = req.params;
    const professor = professores.find(p => p.id === id);

    if (!professor) {
        return res.status(404).send("Id não existente");
    }

    res.json(professor);
};

const listarTurmas = (req, res) => {
    const { id } = req.params;
    const professor = professores.find(p => p.id === id);

    if (!professor) {
        return res.status(404).send("Id não existente");
    }

    res.json(professor.turmas);
};

const atualizarProfessor = (req, res) => {
    const { id } = req.params;
    const { nome, idade, departamento } = req.body;
    const professor = professores.find(p => p.id === id);

    if (!professor) {
        return res.status(404).send("Id não existente");
    }

    if (nome) professor.nome = nome;
    if (idade) professor.idade = idade;
    if (departamento) professor.departamento = departamento;

    res.json(professor);
};

const adicionarTurma = (req, res) => {
    const { id } = req.params;
    const { codigo, disciplina, alunos } = req.body;
    const professor = professores.find(p => p.id === id);

    if (!professor) {
        return res.status(404).send("Id não existente");
    }

    professor.turmas.push({ codigo, disciplina, alunos });
    res.status(201).json(professor);
};

const listarPorDepartamento = (req, res) => {
    const { departamento } = req.params;
    const resultado = professores.filter(
        p => p.departamento.toLowerCase() === departamento.toLowerCase()
    );

    res.json(resultado);
};

const removerProfessor = (req, res) => {
    const { id } = req.params;
    const index = professores.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).send("Id não existente");
    }

    professores.splice(index, 1);
    res.send("Professor removido com sucesso!");
};

module.exports = {
    listarProfessores,
    buscarProfessorPorId,
    listarTurmas,
    atualizarProfessor,
    adicionarTurma,
    listarPorDepartamento,
    removerProfessor
};

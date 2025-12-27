// 1. Array de objetos (alunos e notas)
const alunos = [
    { nome: 'João', nota: 5 },
    { nome: 'Maria', nota: 9 },
    { nome: 'Pedro', nota: 4 },
    { nome: 'Ana', nota: 8 },
    { nome: 'Carlos', nota: 6 },
    { nome: 'Bia', nota: 5.5 }
];

// 2. Função para filtrar alunos com nota maior ou igual a 6
// Usando arrow function e o método .filter()
const filtrarAlunosAprovados = (alunos) => {
    return alunos.filter(aluno => aluno.nota >= 6);
}

// Executando a função
const alunosAprovados = filtrarAlunosAprovados(alunos);

// Exibindo os resultados no console
console.log("Todos os alunos:");
console.log(alunos);

console.log("-----------------");

console.log("Apenas alunos aprovados (nota >= 6):");
console.log(alunosAprovados);
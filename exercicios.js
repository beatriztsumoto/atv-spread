//1 — Copiando um Array

const numeros = [1, 2, 3];
const copiaNumeros = [...numeros];
console.log(numeros);
console.log(copiaNumeros);

//2 — Adicionando Elemento

const frutas = ["Maçã", "Banana"];
const novaLista = [...frutas, "Laranja"];
console.log(novaLista);

//3 — Adicionando no início

const cores = ["Azul", "Verde"];
const novasCores = ["Vermelho", ...cores];
console.log(novasCores);

//4 — Juntando Arrays

const frontend = ["HTML", "CSS"];
const backend = ["Node", "SQL"];
const cursos = [...frontend, ...backend];
console.log(cursos);

//5 — Lista de alunos

const alunos = ["Ana", "Carlos", "Marina"];
const listaCompleta = [...alunos, "João"];
console.log(listaCompleta);


//6 — Atualizando lista de tarefas

const tarefas1 = ["Estudar", "Treinar"];
const tarefasAtualizadas = [...tarefas1, "Ler livro"];
console.log(tarefasAtualizadas);

//7 — Copiando e alterando objeto

const aluno = {
    nome: "Lucas",
    idade: 17
};
const alunoAtualizado = { ...aluno, curso: "Desenvolvimento de Sistemas" };
console.log(alunoAtualizado);

//8 — Alterando propriedade

const produto = {
    nome: "Notebook",
    preco: 3000
};
const produtoComNovoPreco = { ...produto, preco: 3500 };
console.log(produtoComNovoPreco);

//9 — Simulando lista de tarefas

let tarefas2 = [];
tarefas2 = [...tarefas2, "Estudar JS"];
tarefas2 = [...tarefas2, "Fazer exercício"];
tarefas2 = [...tarefas2, "Dormir cedo"];
console.log(tarefas2);

//10 — Lista de compras

const compras = ["Arroz", "Feijão"];
const listaFinal = [...compras, "Macarrão", "Leite", "Ovos"];
console.log(listaFinal);

let tarefas = ["Estudar", "Treinar"];
tarefas = [...tarefas, "Programar"];
tarefas = [...tarefas, "Assistir aula"];
console.log(tarefas);
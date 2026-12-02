import { Biblioteca } from "./Biblioteca";
import { Usuario } from "./Usuario";
import { Livro } from "./Livro";
import { Periodico } from "./Periodico";
import { DVD } from "./DVD";
import { Equipamento } from "./Equipamento";
import { UsuarioNaoEncontradoException } from "./UsuarioNaoEncontradoException";
import { ItemNaoEncontradoException } from "./ItemNaoEncontradoException";
import { UsuarioBloqueadoException } from "./UsuarioBloqueadoException";
import { ItemIndisponivelException } from "./ItemIndisponivelException";

const biblioteca = new Biblioteca();

biblioteca.cadastrarUsuario(new Usuario("2024-123", "Ana Souza"));
biblioteca.cadastrarUsuario(new Usuario("2024-456", "Pedro Lima"));
biblioteca.cadastrarUsuario(new Usuario("2024-789", "Carlos Alves", true));

biblioteca.cadastrarItem(new Livro("L001", "Dom Casmurro"));
biblioteca.cadastrarItem(new Livro("L002", "O Hobbit"));
biblioteca.cadastrarItem(new Periodico("P001", "Revista Ciência Hoje"));
biblioteca.cadastrarItem(new Periodico("P002", "Revista Pesquisa"));
biblioteca.cadastrarItem(new DVD("D001", "Documentário Oceanos"));
biblioteca.cadastrarItem(new DVD("D002", "Interestelar"));
biblioteca.cadastrarItem(new Equipamento("E001", "Calculadora"));
biblioteca.cadastrarItem(new Equipamento("E002", "Projetor"));

function fazerEmprestimo(matricula: string, codigo: string): void {
    try {
        const emprestimo = biblioteca.emprestar(matricula, codigo);
        console.log("Empréstimo realizado:", emprestimo.item.titulo);
        console.log("Devolver até:", emprestimo.dataPrevistaDevolucao.toLocaleDateString());
    } catch (erro) {
        if (erro instanceof UsuarioNaoEncontradoException) {
            console.log(erro.message);
        } else if (erro instanceof ItemNaoEncontradoException) {
            console.log(erro.message);
        } else if (erro instanceof UsuarioBloqueadoException) {
            console.log(erro.message);
        } else if (erro instanceof ItemIndisponivelException) {
            console.log(erro.message);
        }
    }
}

fazerEmprestimo("2024-123", "L001");
fazerEmprestimo("2024-456", "D001");
fazerEmprestimo("2024-123", "P001");

fazerEmprestimo("2024-456", "L001");
fazerEmprestimo("9999-000", "L002");
fazerEmprestimo("2024-789", "L002");
fazerEmprestimo("2024-123", "X999");

try {
    biblioteca.devolver("L001");
    biblioteca.devolver("D001");
    console.log("Duas devoluções realizadas.");
} catch (erro) {
    if (erro instanceof ItemNaoEncontradoException) {
        console.log(erro.message);
    }
}

console.log("Empréstimos ativos:", biblioteca.emprestimos.length);
console.log("Itens disponíveis:", biblioteca.itensDisponiveis().length);

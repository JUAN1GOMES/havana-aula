import { Usuario } from "./Usuario";
import { ItemAcervo } from "./ItemAcervo";
import { Emprestimo } from "./Emprestimo";
import { ItemIndisponivelException } from "./ItemIndisponivelException";
import { UsuarioBloqueadoException } from "./UsuarioBloqueadoException";
import { ItemNaoEncontradoException } from "./ItemNaoEncontradoException";
import { UsuarioNaoEncontradoException } from "./UsuarioNaoEncontradoException";

export class Biblioteca {
    usuarios: Usuario[] = [];
    itens: ItemAcervo[] = [];
    emprestimos: Emprestimo[] = [];

    cadastrarUsuario(usuario: Usuario): void {
        this.usuarios.push(usuario);
    }

    cadastrarItem(item: ItemAcervo): void {
        this.itens.push(item);
    }

    emprestar(matricula: string, codigo: string): Emprestimo {
        const usuario = this.usuarios.find(u => u.matricula === matricula);
        if (!usuario) {
            throw new UsuarioNaoEncontradoException(
                "Usuário com matrícula " + matricula + " não encontrado."
            );
        }

        const item = this.itens.find(i => i.codigo === codigo);
        if (!item) {
            throw new ItemNaoEncontradoException(
                "Item com código " + codigo + " não encontrado."
            );
        }

        if (usuario.bloqueado) {
            throw new UsuarioBloqueadoException(
                "Usuário " + matricula + " está bloqueado."
            );
        }

        if (!item.estaDisponivel()) {
            throw new ItemIndisponivelException(
                "Item " + codigo + " não está disponível."
            );
        }

        item.marcarComoEmprestado();

        const emprestimo = new Emprestimo(usuario, item);
        this.emprestimos.push(emprestimo);

        return emprestimo;
    }

    devolver(codigo: string): void {
        const posicao = this.emprestimos.findIndex(
            e => e.item.codigo === codigo
        );

        if (posicao === -1) {
            throw new ItemNaoEncontradoException(
                "Não existe empréstimo ativo para o item " + codigo + "."
            );
        }

        const emprestimo = this.emprestimos[posicao];
        emprestimo.item.marcarComoDevolvido();
        this.emprestimos.splice(posicao, 1);
    }

    itensDisponiveis(): ItemAcervo[] {
        return this.itens.filter(item => item.estaDisponivel());
    }
}

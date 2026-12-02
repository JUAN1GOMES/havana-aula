import { Emprestavel } from "./Emprestavel";

export abstract class ItemAcervo implements Emprestavel {
    codigo: string;
    titulo: string;
    disponivel: boolean;

    constructor(codigo: string, titulo: string) {
        this.codigo = codigo;
        this.titulo = titulo;
        this.disponivel = true;
    }

    estaDisponivel(): boolean {
        return this.disponivel;
    }

    marcarComoEmprestado(): void {
        this.disponivel = false;
    }

    marcarComoDevolvido(): void {
        this.disponivel = true;
    }

    abstract prazoEmprestimoDias(): number;
}

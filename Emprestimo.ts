import { Usuario } from "./Usuario";
import { ItemAcervo } from "./ItemAcervo";

export class Emprestimo {
    usuario: Usuario;
    item: ItemAcervo;
    dataEmprestimo: Date;
    dataPrevistaDevolucao: Date;

    constructor(usuario: Usuario, item: ItemAcervo) {
        this.usuario = usuario;
        this.item = item;
        this.dataEmprestimo = new Date();
        this.dataPrevistaDevolucao = new Date();
        this.dataPrevistaDevolucao.setDate(
            this.dataPrevistaDevolucao.getDate() + item.prazoEmprestimoDias()
        );
    }
}

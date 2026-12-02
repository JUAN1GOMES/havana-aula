export class Usuario {
    matricula: string;
    nome: string;
    bloqueado: boolean;

    constructor(matricula: string, nome: string, bloqueado: boolean = false) {
        this.matricula = matricula;
        this.nome = nome;
        this.bloqueado = bloqueado;
    }
}

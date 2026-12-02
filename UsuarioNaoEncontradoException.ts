import { BibliotecaException } from "./BibliotecaException";

export class UsuarioNaoEncontradoException extends BibliotecaException {
    constructor(mensagem: string) {
        super(mensagem);
        this.name = "UsuarioNaoEncontradoException";
    }
}

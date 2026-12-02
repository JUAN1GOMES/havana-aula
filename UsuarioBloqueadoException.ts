import { BibliotecaException } from "./BibliotecaException";

export class UsuarioBloqueadoException extends BibliotecaException {
    constructor(mensagem: string) {
        super(mensagem);
        this.name = "UsuarioBloqueadoException";
    }
}

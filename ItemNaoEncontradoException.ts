import { BibliotecaException } from "./BibliotecaException";

export class ItemNaoEncontradoException extends BibliotecaException {
    constructor(mensagem: string) {
        super(mensagem);
        this.name = "ItemNaoEncontradoException";
    }
}

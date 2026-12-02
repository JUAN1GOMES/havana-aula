import { BibliotecaException } from "./BibliotecaException";

export class ItemIndisponivelException extends BibliotecaException {
    constructor(mensagem: string) {
        super(mensagem);
        this.name = "ItemIndisponivelException";
    }
}

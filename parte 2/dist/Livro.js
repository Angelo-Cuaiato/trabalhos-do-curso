"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Livro = void 0;
const Publicacao_1 = require("./Publicacao");
class Livro extends Publicacao_1.Publicacao {
    constructor(titulo, ano, autor) {
        super(titulo, ano);
        this.autor = autor;
    }
    exibir() {
        console.log(`Livro: "${this.titulo}" (${this.ano}) - Autor: ${this.autor}`);
    }
}
exports.Livro = Livro;
//# sourceMappingURL=Livro.js.map
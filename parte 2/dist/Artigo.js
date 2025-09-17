"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Artigo = void 0;
const Publicacao_1 = require("./Publicacao");
class Artigo extends Publicacao_1.Publicacao {
    constructor(titulo, ano, DOI) {
        super(titulo, ano);
        this.DOI = DOI;
    }
    exibir() {
        console.log(`Artigo: "${this.titulo}" (${this.ano}) - DOI: ${this.DOI}`);
    }
}
exports.Artigo = Artigo;
//# sourceMappingURL=Artigo.js.map
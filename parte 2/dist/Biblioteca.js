"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Biblioteca = void 0;
const Livro_1 = require("./Livro");
class Biblioteca {
    constructor() {
        this.publicacoes = [];
    }
    adicionar(...publicacoes) {
        this.publicacoes.push(...publicacoes);
    }
    // Adiciona um Livro usando .push somente se for "seguro"
    // Retorna true se adicionou, false caso contrário
    adicionarLivro(livro) {
        // validações simples
        const tituloValido = typeof livro?.titulo === "string" && livro.titulo.trim().length > 0;
        const autorValido = typeof livro?.autor === "string" && livro.autor.trim().length > 0;
        const anoValido = Number.isFinite(livro?.ano) && livro.ano > 0;
        // evitar duplicados por título+autor (case-insensitive)
        const jaExiste = this.publicacoes.some((p) => p instanceof Livro_1.Livro &&
            p.titulo.toLowerCase() === livro.titulo.toLowerCase() &&
            p.autor.toLowerCase() === livro.autor.toLowerCase());
        if (!tituloValido || !autorValido || !anoValido || jaExiste) {
            return false;
        }
        this.publicacoes.push(livro); // push apenas se for seguro
        return true;
    }
    buscarPorTitulo(titulo) {
        const termo = titulo.toLowerCase();
        return this.publicacoes.filter(p => p.titulo.toLowerCase().includes(termo));
    }
}
exports.Biblioteca = Biblioteca;
//# sourceMappingURL=Biblioteca.js.map
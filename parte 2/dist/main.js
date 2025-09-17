"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Livro_1 = require("./Livro");
const Revista_1 = require("./Revista");
const Artigo_1 = require("./Artigo");
const Biblioteca_1 = require("./Biblioteca");
const biblioteca = new Biblioteca_1.Biblioteca();
const l1 = new Livro_1.Livro("Clean Code", 2008, "Robert C. Martin");
const l2 = new Livro_1.Livro("Código Limpo", 2009, "Robert C. Martin");
const r1 = new Revista_1.Revista("Tech Monthly", 2023, "Edição 42");
const a1 = new Artigo_1.Artigo("TypeScript Tips", 2024, "10.1000/xyz123");
// Adiciona um livro usando método "seguro" (usa push se válido)
const ok = biblioteca.adicionarLivro(l1);
console.log(`Adição segura de livro '${l1.titulo}': ${ok ? "ok" : "falhou"}`);
// Agora podemos adicionar vários itens de uma vez (o l1 será mantido e não duplicado, pois já foi adicionado)
biblioteca.adicionar(l2, r1, a1);
console.log("-- Exibindo todas as publicações --");
biblioteca.publicacoes.forEach(p => p.exibir());
console.log("\n-- Apenas Livros --");
const apenasLivros = biblioteca.publicacoes.filter(p => p instanceof Livro_1.Livro);
apenasLivros.forEach(p => p.exibir());
console.log("\n-- Busca por título: 'code' (case-insensitive) --");
const resultados1 = biblioteca.buscarPorTitulo("code");
resultados1.forEach(p => p.exibir());
console.log("\n-- Busca por título: 'Tech' --");
const resultados2 = biblioteca.buscarPorTitulo("Tech");
resultados2.forEach(p => p.exibir());
//# sourceMappingURL=main.js.map
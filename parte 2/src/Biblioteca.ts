import { Publicacao } from "./Publicacao";
import { Livro } from "./Livro";

export class Biblioteca {
  publicacoes: Publicacao[] = [];

  adicionar(...publicacoes: Publicacao[]): void {
    this.publicacoes.push(...publicacoes);
  }

  // Adiciona um Livro usando .push somente se for "seguro"
  // Retorna true se adicionou, false caso contrário
  adicionarLivro(livro: Livro): boolean {
    // validações simples
    const tituloValido = typeof livro?.titulo === "string" && livro.titulo.trim().length > 0;
    const autorValido = typeof livro?.autor === "string" && livro.autor.trim().length > 0;
    const anoValido = Number.isFinite(livro?.ano) && livro.ano > 0;

    // evitar duplicados por título+autor (case-insensitive)
    const jaExiste = this.publicacoes.some(
      (p) => p instanceof Livro &&
        p.titulo.toLowerCase() === livro.titulo.toLowerCase() &&
        (p as Livro).autor.toLowerCase() === livro.autor.toLowerCase()
    );

    if (!tituloValido || !autorValido || !anoValido || jaExiste) {
      return false;
    }

    this.publicacoes.push(livro); // push apenas se for seguro
    return true;
  }

  buscarPorTitulo(titulo: string): Publicacao[] {
    const termo = titulo.toLowerCase();
    return this.publicacoes.filter(p => p.titulo.toLowerCase().includes(termo));
  }
}

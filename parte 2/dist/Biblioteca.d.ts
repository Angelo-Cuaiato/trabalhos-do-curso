import { Publicacao } from "./Publicacao";
import { Livro } from "./Livro";
export declare class Biblioteca {
    publicacoes: Publicacao[];
    adicionar(...publicacoes: Publicacao[]): void;
    adicionarLivro(livro: Livro): boolean;
    buscarPorTitulo(titulo: string): Publicacao[];
}
//# sourceMappingURL=Biblioteca.d.ts.map
import { Publicacao } from "./Publicacao";

export class Livro extends Publicacao {
  constructor(titulo: string, ano: number, public autor: string) {
    super(titulo, ano);
  }

  exibir(): void {
    console.log(`Livro: "${this.titulo}" (${this.ano}) - Autor: ${this.autor}`);
  }
}

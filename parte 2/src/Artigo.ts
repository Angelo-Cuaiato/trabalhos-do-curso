import { Publicacao } from "./Publicacao";

export class Artigo extends Publicacao {
  constructor(titulo: string, ano: number, public DOI: string) {
    super(titulo, ano);
  }

  exibir(): void {
    console.log(`Artigo: "${this.titulo}" (${this.ano}) - DOI: ${this.DOI}`);
  }
}

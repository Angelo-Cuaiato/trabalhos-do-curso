export class Missao {
  private titulo: string;
  private dificuldade: number;

  constructor(titulo: string, dificuldade: number) {
    this.titulo = titulo;
    this.dificuldade = dificuldade;
  }

  public getTitulo(): string {
    return this.titulo;
  }

  public getDificuldade(): number {
    return this.dificuldade;
  }
}

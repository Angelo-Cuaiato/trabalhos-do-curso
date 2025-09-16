import { Missao } from './Missao';

export abstract class Personagem {
  protected nome: string;
  protected nivel: number;
  private missoes: Missao[];

  constructor(nome: string, nivel: number) {
    this.nome = nome;
    this.nivel = nivel;
    this.missoes = [];
  }

  // getters públicos para uso externo no jogo
  public getNome(): string {
    return this.nome;
  }

  public getNivel(): number {
    return this.nivel;
  }

  public getMissoesAceitas(): Missao[] {
    return [...this.missoes]; // retorna cópia para evitar mutação externa
  }

  public aceitarMissao(missao: Missao): void {
    // adiciona a missão à lista de missões aceitas
    this.missoes.push(missao);
    console.log(`${this.nome} aceitou a missão: ${missao.getTitulo()}`);
  }

  public concluirMissao(missao: Missao): void {
    // somente permite conclusão se a missão foi aceita
    const index = this.missoes.findIndex(m => m.getTitulo() === missao.getTitulo());
    if (index === -1) {
      console.log(`${this.nome} não pode concluir a missão '${missao.getTitulo()}' pois não a aceitou.`);
      return;
    }

    // verifica nível mínimo
    if (this.nivel < missao.getDificuldade()) {
      console.log(`${this.nome} não tem nível suficiente para concluir '${missao.getTitulo()}'.`);
      return;
    }

    // remove a missão da lista de aceitas
    this.missoes.splice(index, 1);
    console.log(`${this.nome} concluiu a missão: ${missao.getTitulo()}`);
  }

  // helper para testes / exibição
  protected listarMissoesAceitas(): string[] {
    return this.missoes.map(m => m.getTitulo());
  }

  public abstract status(): void;
}

import { Personagem } from './Personagem';
import { Missao } from './Missao';

export class Heroi extends Personagem {
  private honra: number;

  constructor(nome: string, nivel: number, honra = 0) {
    super(nome, nivel);
    this.honra = honra;
  }

  public ganharHonra(valor: number): void {
    this.honra += valor;
  }

  public getHonra(): number {
    return this.honra;
  }

  // Habilidades por honra
  // 3+: Golpe de Justiça | 6+: Escudo da Luz | 9+: Bênção
  public getHabilidadesDisponiveis(): string[] {
    const habilidades: string[] = [];
    if (this.honra >= 3) habilidades.push('Golpe de Justiça');
    if (this.honra >= 6) habilidades.push('Escudo da Luz');
    if (this.honra >= 9) habilidades.push('Bênção');
    return habilidades;
  }

  public override status(): void {
    console.log(`Herói: ${this.nome} | Nível: ${this.nivel} | Honra: ${this.honra} | Missões: ${this.listarMissoesAceitas().join(', ') || 'nenhuma'}`);
  }

  // opcional: sobrescrever concluirMissao para ganhar honra ao concluir
  public override concluirMissao(missao: Missao): void {
    // tenta concluir usando lógica da superclasse (que remove a missão se possível)
    const antes = this.listarMissoesAceitas();
    super.concluirMissao(missao);
    const depois = this.listarMissoesAceitas();
    // se a missão foi removida (concluída), ganha honra igual à dificuldade
    if (antes.length > depois.length) {
      this.ganharHonra(missao.getDificuldade());
      console.log(`${this.nome} ganhou ${missao.getDificuldade()} de honra.`);
    }
  }
}

import { Personagem } from './Personagem';
import { Missao } from './Missao';

export class Vilao extends Personagem {
  private infamia: number;

  constructor(nome: string, nivel: number, infamia = 0) {
    super(nome, nivel);
    this.infamia = infamia;
  }

  public ganharInfamia(valor: number): void {
    this.infamia += valor;
  }

  public getInfamia(): number {
    return this.infamia;
  }

  // Habilidades desbloqueadas por infâmia
  // 3+: Intimidar | 6+: Golpe Sombrio | 9+: Ritual das Sombras
  public getHabilidadesDisponiveis(): string[] {
    const habilidades: string[] = [];
    if (this.infamia >= 3) habilidades.push('Intimidar');
    if (this.infamia >= 6) habilidades.push('Golpe Sombrio');
    if (this.infamia >= 9) habilidades.push('Ritual das Sombras');
    return habilidades;
  }

  public override status(): void {
    console.log(`Vilão: ${this.nome} | Nível: ${this.nivel} | Infâmia: ${this.infamia} | Missões: ${this.listarMissoesAceitas().join(', ') || 'nenhuma'}`);
  }

  public override concluirMissao(missao: Missao): void {
    const antes = this.listarMissoesAceitas();
    super.concluirMissao(missao);
    const depois = this.listarMissoesAceitas();
    if (antes.length > depois.length) {
      this.ganharInfamia(missao.getDificuldade());
      console.log(`${this.nome} ganhou ${missao.getDificuldade()} de infâmia.`);
    }
  }
}

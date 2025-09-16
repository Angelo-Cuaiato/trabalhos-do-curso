
import { Heroi } from './Heroi';
import { Vilao } from './Vilao';
import { Missao } from './Missao';
import * as readlineSync from 'readline-sync';

// Missões separadas por alinhamento
const missoesHeroi: Missao[] = [
	new Missao('Salvar a vila', 2),
	new Missao('Resgatar o príncipe', 4),
	new Missao('Derrotar o dragão', 6),
	new Missao('Purificar a cripta antiga', 7),
	new Missao('Selar o portal demoníaco', 8),
	new Missao('Enfrentar o rei caído', 9),
];

const missoesVilao: Missao[] = [
	new Missao('Espalhar o caos', 2),
	new Missao('Roubar o tesouro', 3),
	new Missao('Sequestrar o nobre', 5),
	new Missao('Dominar a guilda dos ladrões', 6),
	new Missao('Corromper o coração da floresta', 7),
	new Missao('Usurpar o trono sombrio', 9),
];

const personagens = [
	new Heroi('Miguel Ku', 2),
	new Vilao('Bruno', 2),
];

function escolherPersonagem() {
	console.log('Escolha seu personagem:');
	personagens.forEach((p, i) => {
		console.log(`${i + 1}. ${p instanceof Heroi ? 'Herói' : 'Vilão'}: ${p.getNome()} (Nível ${p.getNivel()})`);
	});
	const idx = readlineSync.questionInt('Digite o número: ') - 1;
	return personagens[idx];
}

function escolherMissao(personagem: Heroi | Vilao) {
	const lista = personagem instanceof Heroi ? missoesHeroi : missoesVilao;
	console.log('Missões disponíveis:');
	lista.forEach((m, i) => {
		console.log(`${i + 1}. ${m.getTitulo()} (Dificuldade: ${m.getDificuldade()})`);
	});
	const idx = readlineSync.questionInt('Digite o número da missão: ') - 1;
	return lista[idx];
}

function batalhaTurnos(personagem: Heroi | Vilao, missao: Missao): boolean {
	// estatísticas escalonadas pelo nível/dificuldade
	let hpJogador = 12 + personagem.getNivel() * 3;
	let hpInimigo = 10 + missao.getDificuldade() * 5;
	const atkJogadorBase = 2 + Math.floor(personagem.getNivel() * 1.2);
	const atkInimigoBase = 2 + Math.floor(missao.getDificuldade() * 1.5);
	let debuffInimigo = 0; // reduz o ataque do inimigo (por Intimidar)
	let ritualUsado = false; // limita o Ritual das Sombras a 1 uso por batalha
	let reducaoDanoTurnos = 0; // número de ataques inimigos reduzidos (Escudo da Luz)
	let bencaoUsada = false; // Bênção só 1x por batalha

	console.log(`\nInício da batalha! Inimigo: ${missao.getTitulo()} (Dificuldade ${missao.getDificuldade()})`);
	while (hpJogador > 0 && hpInimigo > 0) {
		console.log(`\nSeu HP: ${hpJogador} | HP Inimigo: ${hpInimigo}`);
			console.log('1. Atacar');
			console.log('2. Fugir');
			if (personagem instanceof Vilao || personagem instanceof Heroi) {
				console.log('3. Usar habilidade');
			}
			const acao = readlineSync.questionInt('Escolha sua ação: ');

		if (acao === 2) {
			console.log('Você fugiu da batalha!');
			return false;
		}

			// turno do jogador
			if (acao === 1) {
				const danoJog = Math.max(1, atkJogadorBase + Math.floor(Math.random() * 4) - 1);
				hpInimigo -= danoJog;
				console.log(`Você atacou e causou ${danoJog} de dano!`);
			} else if (acao === 3) {
				if (personagem instanceof Vilao) {
					const habilidades = personagem.getHabilidadesDisponiveis();
					if (habilidades.length === 0) {
						console.log('Nenhuma habilidade disponível ainda. Ataque básico será usado.');
						const danoJog = Math.max(1, atkJogadorBase + Math.floor(Math.random() * 4) - 1);
						hpInimigo -= danoJog;
						console.log(`Você atacou e causou ${danoJog} de dano!`);
					} else {
						console.log('Habilidades disponíveis:');
						habilidades.forEach((h, i) => console.log(`${i + 1}. ${h}`));
						const idxHab = readlineSync.questionInt('Escolha a habilidade: ') - 1;
						const hab = habilidades[idxHab];
						if (!hab) {
							console.log('Escolha inválida. Turno perdido.');
						} else if (hab === 'Intimidar') {
							const reducao = 2;
							debuffInimigo += reducao;
							console.log(`Você usou Intimidar! Ataque do inimigo reduzido em ${reducao}.`);
						} else if (hab === 'Golpe Sombrio') {
							const dano = Math.max(1, atkJogadorBase + 4 + Math.floor(Math.random() * 3));
							hpInimigo -= dano;
							console.log(`Golpe Sombrio! Você causou ${dano} de dano!`);
						} else if (hab === 'Ritual das Sombras') {
							if (ritualUsado) {
								console.log('Ritual já usado nesta batalha.');
							} else {
								const cura = 5 + Math.floor(personagem.getNivel() / 2);
								hpJogador += cura;
								ritualUsado = true;
								console.log(`Ritual das Sombras! Você recuperou ${cura} de HP.`);
							}
						}
					}
				} else if (personagem instanceof Heroi) {
					const habilidades = personagem.getHabilidadesDisponiveis();
					if (habilidades.length === 0) {
						console.log('Nenhuma habilidade disponível ainda. Ataque básico será usado.');
						const danoJog = Math.max(1, atkJogadorBase + Math.floor(Math.random() * 4) - 1);
						hpInimigo -= danoJog;
						console.log(`Você atacou e causou ${danoJog} de dano!`);
					} else {
						console.log('Habilidades disponíveis:');
						habilidades.forEach((h, i) => console.log(`${i + 1}. ${h}`));
						const idxHab = readlineSync.questionInt('Escolha a habilidade: ') - 1;
						const hab = habilidades[idxHab];
						if (!hab) {
							console.log('Escolha inválida. Turno perdido.');
						} else if (hab === 'Golpe de Justiça') {
							const dano = Math.max(1, atkJogadorBase + 3 + Math.floor(Math.random() * 3));
							hpInimigo -= dano;
							console.log(`Golpe de Justiça! Você causou ${dano} de dano!`);
						} else if (hab === 'Escudo da Luz') {
							const turnos = 2;
							reducaoDanoTurnos += turnos;
							console.log(`Escudo da Luz! Você reduzirá o dano dos próximos ${turnos} golpes inimigos.`);
						} else if (hab === 'Bênção') {
							if (bencaoUsada) {
								console.log('Bênção já usada nesta batalha.');
							} else {
								const cura = 5 + Math.floor(personagem.getNivel() / 2);
								hpJogador += cura;
								bencaoUsada = true;
								console.log(`Bênção! Você recuperou ${cura} de HP.`);
							}
						}
					}
				}
			}
		if (hpInimigo <= 0) break;

		// turno do inimigo
			const atkInimigoEfetivo = Math.max(1, atkInimigoBase - debuffInimigo);
			let danoIni = Math.max(1, atkInimigoEfetivo + Math.floor(Math.random() * 4) - 1);
			if (reducaoDanoTurnos > 0) {
				const reducao = 3;
				danoIni = Math.max(0, danoIni - reducao);
				reducaoDanoTurnos--;
				console.log(`Seu Escudo da Luz reduziu ${reducao} de dano!`);
			}
		hpJogador -= danoIni;
		console.log(`O inimigo atacou e causou ${danoIni} de dano!`);
	}

	if (hpInimigo <= 0) {
		console.log('Vitória!');
		return true;
	} else {
		console.log('Derrota...');
		return false;
	}
}

function menu(personagem: Heroi | Vilao) {
	while (true) {
		console.log('\n--- MENU ---');
		console.log('1. Aceitar missão');
		console.log('2. Enfrentar missão (batalha)');
		console.log('3. Ver status');
		console.log('4. Sair');
		const escolha = readlineSync.questionInt('Escolha uma opção: ');
			if (escolha === 1) {
				const missao = escolherMissao(personagem);
			personagem.aceitarMissao(missao);
		} else if (escolha === 2) {
			const aceitas = personagem.getMissoesAceitas();
			if (aceitas.length === 0) {
				console.log('Nenhuma missão aceita.');
				continue;
			}
			console.log('Missões aceitas:');
			aceitas.forEach((m, i) => console.log(`${i + 1}. ${m.getTitulo()} (Dif: ${m.getDificuldade()})`));
			const idx = readlineSync.questionInt('Digite o número da missão para concluir: ') - 1;
			const missao = aceitas[idx];
			if (!missao) {
				console.log('Escolha inválida.');
				continue;
			}
			// opcional: checar nível antes de batalhar
			if (personagem.getNivel() < missao.getDificuldade()) {
				console.log('Nível insuficiente para enfrentar esta missão.');
				continue;
			}
			const venceu = batalhaTurnos(personagem, missao);
			if (venceu) {
				personagem.concluirMissao(missao);
			}
		} else if (escolha === 3) {
			personagem.status();
		} else if (escolha === 4) {
			console.log('Saindo do jogo.');
			break;
		}
	}
}

console.log('Bem-vindo ao RPG de Missões!');
const personagem = escolherPersonagem();
menu(personagem);

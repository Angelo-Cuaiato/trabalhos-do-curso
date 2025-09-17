import { IPublicacao } from "./IPublicacao";

export abstract class Publicacao implements IPublicacao {
  constructor(public titulo: string, public ano: number) {}
  abstract exibir(): void;
}

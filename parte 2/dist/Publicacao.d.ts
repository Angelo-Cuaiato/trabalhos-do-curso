import { IPublicacao } from "./IPublicacao";
export declare abstract class Publicacao implements IPublicacao {
    titulo: string;
    ano: number;
    constructor(titulo: string, ano: number);
    abstract exibir(): void;
}
//# sourceMappingURL=Publicacao.d.ts.map
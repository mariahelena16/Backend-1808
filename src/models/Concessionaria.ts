export class Concessionaria {
    id: number | any;
    nome: string;
    cnpj: string;
    cidade: string;

    constructor(
        id: any = null,
        nome: string,
        cnpj: string,
        cidade: string
    ) {
        this.id = id;
        this.nome = nome;
        this.cnpj = cnpj;
        this.cidade = cidade;
    }
}
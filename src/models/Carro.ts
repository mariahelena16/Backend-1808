export class Carro {
    id:  number| any;
    nome: string;
    tipo: string;



    constructor(id: any = null, nome: string, tipo: string) {
        this.id = id;
        this.nome = nome;
        this.tipo = tipo;
    }

   

}
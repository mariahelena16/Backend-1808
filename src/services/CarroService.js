export class CarroService {

    constructor(repository) {
        this.repository = repository;
    }

    async cadastrar(nome, tipo) {

        if (!nome || nome.length < 2)
            throw new Error('Nome inválido'); {

            if (!tipo)
                throw new Error('Tipo inválido');

            return await this.repository.salvar(new Carro(nome, tipo));
        }
    }

    async listar() {
        return await this.repository.listarTodos();
    }
    async buscarPorId(id) {
        const carro = await this.repository.buscarPorId(id);
        if (!carro) throw new Error('Carro não encontrado');

        return carro;
    }
    async atualizar(id, nome, tipo) {
        if (!id) throw new Error('ID inválido');
        if (!nome || !tipo) throw new Error('Nome obrigatórios');

        await this.buscarPorId(id);
        const carroAtualizado = new Carro(id, nome, tipo);
        return await this.repository.atualizar(id, carroAtualizado);


    }
    async excluir(id) {
        await this.buscarPorId(id);
        return await this.repository.excluir(id);
    }
}
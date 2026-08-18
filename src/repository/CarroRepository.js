import prisma from '@/src/lib/prisma';
import { Carro } from '@/src/models/Carro';

export class CarroRepository {

    async salvar(obj) {
        return await prisma.carros.create({
            data: {
                nome: obj.nome,
                tipo: obj.tipo
            }
        });
    }

    async listarTodos() {
        const dados = await prisma.carros.findMany();

        return dados.map(d => new Carro(d.id, d.nome, d.tipo));
    }

    async buscarPorId(id) {
        const dado = await prisma.carros.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!dado) return null;

        return new Carro(
            dado.id,
            dado.nome,
            dado.tipo
        );
    }

    async atualizar(id, obj) {
        return await prisma.carros.update({
            where: {
                id: Number(id)
            },
            data: {
                nome: obj.nome,
                tipo: obj.tipo
            }
        });
    }

    async excluir(id) {
        return await prisma.carros.delete({
            where: {
                id: Number(id)
            }
        });
    }
}
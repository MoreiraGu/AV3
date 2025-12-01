import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export class ClienteModel {
  static async criar(data: {
    nome: string;
    email: string;
    telefone: string;
  }) {
    return prisma.clientes.create({
      data: {
        nome: data.nome,
        email: data.email,
        telefone: data.telefone,
      },
    });
  }

  static async atualizar(id: number, data: any) {
    return prisma.clientes.update({
      where: { id },
      data,
    });
  }

  static async carregarTodos() {
    return prisma.clientes.findMany({
      include: {
        aeronaves: true, // Cliente → Aeronaves
      },
    });
  }

  static async carregarPorId(id: number) {
    return prisma.clientes.findUnique({
      where: { id },
      include: {
        aeronaves: true,
      },
    });
  }

  static async deletar(id: number) {
    return prisma.clientes.delete({
      where: { id },
    });
  }
}

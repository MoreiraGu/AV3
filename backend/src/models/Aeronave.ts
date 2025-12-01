import { PrismaClient } from "@prisma/client";
import { TipoAeronave } from "../enums/enums";

const prisma = new PrismaClient();

export class AeronaveModel {
  static async criar(data: {
    codigo: string;
    modelo: string;
    tipo: TipoAeronave;
    capacidade?: number;
    alcance?: number;
    dataEntrega?: Date;
    clienteId?: number;
  }) {
    return prisma.aeronaves.create({
      data: {
        codigo: data.codigo,
        modelo: data.modelo,
        tipo: data.tipo,
        capacidade: data.capacidade,
        alcance: data.alcance,
        dataEntrega: data.dataEntrega,
        clienteId: data.clienteId,
      },
    });
  }

  static async atualizar(codigo: string, data: any) {
    return prisma.aeronaves.update({
      where: { codigo },
      data,
    });
  }

  static async carregarTodos() {
    return prisma.aeronaves.findMany({
      include: {
        cliente: true,
        pecas: true,
        etapas: true,
        testes: true,
      },
    });
  }

  static async carregarPorCodigo(codigo: string) {
    return prisma.aeronaves.findUnique({
      where: { codigo },
      include: {
        cliente: true,
        pecas: true,
        etapas: true,
        testes: true,
      },
    });
  }

  static async deletar(codigo: string) {
    return prisma.aeronaves.delete({
      where: { codigo },
    });
  }
}

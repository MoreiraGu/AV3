// src/models/Peca.ts
import { PrismaClient } from "@prisma/client";
import { TipoPeca, StatusPeca } from "../enums/enums";

const prisma = new PrismaClient();

export class Peca {
  constructor(
    public nome: string,
    public tipo: TipoPeca,
    public fornecedor: string,
    public status: StatusPeca,
    public aeronaveCodigo?: string
  ) {}

  async atualizarStatus(novoStatus: StatusPeca) {
    this.status = novoStatus;
    await this.salvar();
  }

  async salvar(): Promise<void> {
    // Primeiro busca se já existe peça com esse nome + aeronave
    const existente = await prisma.pecas.findFirst({
      where: {
        nome: this.nome,
        aeronaveCodigo: this.aeronaveCodigo ?? null,
      },
    });

    if (existente) {
      // Atualiza
      await prisma.pecas.update({
        where: { id: existente.id },
        data: {
          tipo: this.tipo,
          fornecedor: this.fornecedor,
          status: this.status,
          aeronaveCodigo: this.aeronaveCodigo,
        },
      });
    } else {
      // Cria nova
      await prisma.pecas.create({
        data: {
          nome: this.nome,
          tipo: this.tipo,
          fornecedor: this.fornecedor,
          status: this.status,
          aeronaveCodigo: this.aeronaveCodigo,
        },
      });
    }
  }

  static async carregarTodos() {
    return await prisma.pecas.findMany();
  }

  static async carregarPorAeronave(codigoAeronave: string) {
    return await prisma.pecas.findMany({
      where: { aeronaveCodigo: codigoAeronave },
    });
  }
}

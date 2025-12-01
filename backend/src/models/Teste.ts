// src/models/Teste.ts
import { PrismaClient } from "@prisma/client";
import { TipoTeste, ResultadoTeste } from "../enums/enums";

const prisma = new PrismaClient();

export class Teste {
  constructor(
    public tipo: TipoTeste,
    public resultado: ResultadoTeste,
    public aeronaveCodigo: string
  ) {}

  async salvar(): Promise<void> {
    await prisma.testes.create({
      data: {
        tipo: this.tipo,
        resultado: this.resultado,
        aeronaveCodigo: this.aeronaveCodigo,
      },
    });
  }

  static async carregarTodos() {
    return await prisma.testes.findMany();
  }

  static async carregarPorAeronave(codigoAeronave: string) {
    return await prisma.testes.findMany({
      where: { aeronaveCodigo: codigoAeronave },
    });
  }
}

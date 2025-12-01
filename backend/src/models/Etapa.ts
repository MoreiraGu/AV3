import { PrismaClient } from "@prisma/client";
import { StatusEtapa } from "../enums/enums";

const prisma = new PrismaClient();

export class Etapa {
  // =====================
  // CRIAR ETAPA
  // =====================
  static async criar(data: {
    nome: string;
    prazo: string; // ou Date
    status?: StatusEtapa;
    aeronaveCodigo: string;
    funcionariosIds?: string[];
  }) {
    // 1. Criar etapa
    const etapa = await prisma.etapas.create({
      data: {
        nome: data.nome,
        prazo: new Date(data.prazo),
        status: data.status ?? StatusEtapa.PENDENTE,
        aeronaveCodigo: data.aeronaveCodigo,
      },
    });

    // 2. Inserir funcionários na tabela pivô
    if (data.funcionariosIds && data.funcionariosIds.length > 0) {
      await prisma.etapa_funcionarios.createMany({
        data: data.funcionariosIds.map(fid => ({
          etapaId: etapa.id,
          funcionarioId: fid
        })),
        skipDuplicates: true
      });
    }

    return this.carregarPorId(etapa.id);
  }

  // =====================
  // ATUALIZAR ETAPA
  // =====================
  static async atualizar(id: number, data: {
    nome?: string;
    prazo?: string;
    status?: StatusEtapa;
    aeronaveCodigo?: string;
    funcionariosIds?: string[];
  }) {
    const { funcionariosIds, ...resto } = data;

    // Atualiza dados básicos
    const etapa = await prisma.etapas.update({
      where: { id },
      data: {
        ...resto,
        prazo: data.prazo ? new Date(data.prazo) : undefined,
      },
    });

    // Se mandou lista nova de funcionários → substituir
    if (funcionariosIds) {
      await prisma.etapa_funcionarios.deleteMany({
        where: { etapaId: id },
      });

      await prisma.etapa_funcionarios.createMany({
        data: funcionariosIds.map(fid => ({
          etapaId: id,
          funcionarioId: fid
        }))
      });
    }

    return this.carregarPorId(id);
  }

  // =====================
  // CARREGAR TODOS
  // =====================
  static async carregarTodos() {
    return prisma.etapas.findMany({
      include: {
        aeronave: true,
        funcionarios: {
          include: { funcionario: true }
        }
      }
    });
  }

  // =====================
  // CARREGAR POR ID
  // =====================
  static async carregarPorId(id: number) {
    return prisma.etapas.findUnique({
      where: { id },
      include: {
        aeronave: true,
        funcionarios: {
          include: { funcionario: true }
        }
      }
    });
  }

  // =====================
  // DELETAR
  // =====================
  static async deletar(id: number) {
    return prisma.etapas.delete({
      where: { id }
    });
  }
}

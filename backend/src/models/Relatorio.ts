// src/models/Relatorio.ts
import { PrismaClient } from "@prisma/client";
import * as fs from "fs";
import * as path from "path";

const prisma = new PrismaClient();

const RELATORIOS_TXT_DIR = "src/Relatorios";

export class Relatorio {
  public conteudo: any;

  /**
   * Gera o relatório completo de uma aeronave usando Prisma
   */
  async gerarRelatorio(aeronaveCodigo: string): Promise<void> {
    // Busca aeronave com todas as relações
    const aeronave = await prisma.aeronaves.findUnique({
      where: { codigo: aeronaveCodigo },
      include: {
        cliente: true,
        pecas: true,
        etapas: {
          include: {
            funcionarios: {
              include: { funcionario: true }
            }
          }
        },
        testes: true,
      },
    });

    if (!aeronave) throw new Error("Aeronave não encontrada.");

    // Transformar dados para relatório
    this.conteudo = {
      aeronave: {
        codigo: aeronave.codigo,
        modelo: aeronave.modelo,
        tipo: aeronave.tipo,
        capacidade: aeronave.capacidade,
        alcance: aeronave.alcance,
        dataEntrega: aeronave.dataEntrega,
        cliente: aeronave.cliente,
      },
      pecas: aeronave.pecas.map(p => ({
        nome: p.nome,
        tipo: p.tipo,
        fornecedor: p.fornecedor,
        status: p.status,
      })),
      etapas: aeronave.etapas.map(e => ({
        nome: e.nome,
        prazo: e.prazo,
        status: e.status,
        funcionarios: e.funcionarios.map(f => ({
          id: f.funcionario.id,
          nome: f.funcionario.nome
        }))
      })),
      testes: aeronave.testes.map(t => ({
        tipo: t.tipo,
        resultado: t.resultado
      })),
    };
  }

  /**
   * Salva relatório em TXT (não precisa de JSON)
   */
  async salvarEmArquivo(): Promise<void> {
    if (!this.conteudo) throw new Error("Gere o relatório antes de salvar.");

    if (!fs.existsSync(RELATORIOS_TXT_DIR)) {
      fs.mkdirSync(RELATORIOS_TXT_DIR, { recursive: true });
    }

    const cliente = this.conteudo.aeronave.cliente?.nome?.replace(/\s+/g, "_") ?? "sem_cliente";
    const aeronave = this.conteudo.aeronave.modelo.replace(/\s+/g, "_");
    const fileName = `relatorio_${cliente}_${aeronave}.txt`;
    const filePath = path.join(RELATORIOS_TXT_DIR, fileName);

    const a = this.conteudo.aeronave;
    let texto = `===== RELATÓRIO =====\n`;
    texto += `Aeronave: ${a.codigo} - ${a.modelo}\n`;
    texto += `Tipo: ${a.tipo} | Capacidade: ${a.capacidade ?? "N/D"} | Alcance: ${a.alcance ?? "N/D"}\n`;
    texto += `Data de Entrega: ${a.dataEntrega ?? "N/D"}\n`;

    if (a.cliente) {
      texto += `Cliente: ${a.cliente.nome} | Email: ${a.cliente.email} | Telefone: ${a.cliente.telefone ?? "N/D"}\n\n`;
    }

    texto += "\n--- Peças ---\n";
    if (this.conteudo.pecas.length === 0) {
      texto += "Nenhuma peça cadastrada.\n";
    } else {
      this.conteudo.pecas.forEach((p: any, idx: number) => {
        texto += `${idx + 1}. ${p.nome} | Tipo: ${p.tipo} | Fornecedor: ${p.fornecedor} | Status: ${p.status}\n`;
      });
    }

    texto += "\n--- Etapas ---\n";
    if (this.conteudo.etapas.length === 0) {
      texto += "Nenhuma etapa cadastrada.\n";
    } else {
      this.conteudo.etapas.forEach((e: any, idx: number) => {
        texto += `${idx + 1}. ${e.nome} | Prazo: ${e.prazo} | Status: ${e.status}\n`;
        texto += `   Funcionários: ${e.funcionarios.length > 0 ? e.funcionarios.map((f: any) => f.nome).join(", ") : "Nenhum"}\n`;
      });
    }

    texto += "\n--- Testes ---\n";
    if (this.conteudo.testes.length === 0) {
      texto += "Nenhum teste registrado.\n";
    } else {
      this.conteudo.testes.forEach((t: any, idx: number) => {
        texto += `${idx + 1}. Tipo: ${t.tipo} | Resultado: ${t.resultado}\n`;
      });
    }

    fs.writeFileSync(filePath, texto, "utf-8");
    console.log(`Relatório TXT criado em: ${filePath}`);
  }
}

// src/routes/relatorioRoutes.ts
import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";

const prisma = new PrismaClient();
const router = Router();

const RELATORIOS_TXT_DIR = "src/Relatorios";

// ===============================
// POST /relatorios/gerar
// Gera relatório de uma aeronave
// ===============================
router.post("/gerar", async (req, res) => {
  const { codigoAeronave } = req.body;

  if (!codigoAeronave) {
    return res.status(400).json({ erro: "Código da aeronave é obrigatório." });
  }

  try {
    // Buscar aeronave com cliente, peças, etapas e testes
    const aeronave = await prisma.aeronaves.findUnique({
      where: { codigo: codigoAeronave },
      include: {
        cliente: true,
        pecas: true,
        etapas: { include: { funcionarios: { include: { funcionario: true } } } },
        testes: true,
      },
    });

    if (!aeronave) {
      return res.status(404).json({ erro: "Aeronave não encontrada." });
    }

    // Montar relatório
    const relatorio = {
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
        funcionarios: e.funcionarios.map(f => f.funcionario.nome),
      })),
      testes: aeronave.testes.map(t => ({
        tipo: t.tipo,
        resultado: t.resultado,
      })),
    };

    // Salvar TXT
    if (!fs.existsSync(RELATORIOS_TXT_DIR)) {
      fs.mkdirSync(RELATORIOS_TXT_DIR, { recursive: true });
    }

    const cliente = relatorio.aeronave.cliente?.nome?.replace(/\s+/g, "_") ?? "sem_cliente";
    const aeronaveModelo = relatorio.aeronave.modelo.replace(/\s+/g, "_");
    const fileName = `relatorio_${cliente}_${aeronaveModelo}.txt`;
    const filePath = path.join(RELATORIOS_TXT_DIR, fileName);

    let texto = `===== RELATÓRIO =====\n`;
    texto += `Aeronave: ${relatorio.aeronave.codigo} - ${relatorio.aeronave.modelo}\n`;
    texto += `Tipo: ${relatorio.aeronave.tipo} | Capacidade: ${relatorio.aeronave.capacidade ?? "N/D"} | Alcance: ${relatorio.aeronave.alcance ?? "N/D"}\n`;
    texto += `Data de Entrega: ${relatorio.aeronave.dataEntrega ?? "N/D"}\n`;
    if (relatorio.aeronave.cliente) {
      texto += `Cliente: ${relatorio.aeronave.cliente.nome} | Email: ${relatorio.aeronave.cliente.email} | Telefone: ${relatorio.aeronave.cliente.telefone ?? "N/D"}\n\n`;
    }

    texto += "\n--- Peças ---\n";
    texto += relatorio.pecas.length
      ? relatorio.pecas.map((p, i) => `${i + 1}. ${p.nome} | Tipo: ${p.tipo} | Fornecedor: ${p.fornecedor} | Status: ${p.status}`).join("\n")
      : "Nenhuma peça cadastrada.\n";

    texto += "\n\n--- Etapas ---\n";
    texto += relatorio.etapas.length
      ? relatorio.etapas.map((e, i) => `${i + 1}. ${e.nome} | Prazo: ${e.prazo} | Status: ${e.status}\n   Funcionários: ${e.funcionarios.join(", ") || "Nenhum"}`).join("\n")
      : "Nenhuma etapa cadastrada.\n";

    texto += "\n\n--- Testes ---\n";
    texto += relatorio.testes.length
      ? relatorio.testes.map((t, i) => `${i + 1}. Tipo: ${t.tipo} | Resultado: ${t.resultado}`).join("\n")
      : "Nenhum teste registrado.\n";

    fs.writeFileSync(filePath, texto, "utf-8");

    console.log(`Relatório TXT criado em: ${filePath}`);

    res.json({ mensagem: "Relatório gerado com sucesso.", relatorio });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao gerar relatório.", detalhes: err.message });
  }
});

// ===============================
// GET /relatorios
// Lista todos os relatórios gerados (consultando o banco)
router.get("/", async (req, res) => {
  try {
    const aeronaves = await prisma.aeronaves.findMany({
      include: {
        cliente: true,
        pecas: true,
        etapas: { include: { funcionarios: { include: { funcionario: true } } } },
        testes: true,
      },
    });

    const relatorios = aeronaves.map(aeronave => ({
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
        prazo: e.prazo
          ? new Date(e.prazo).toLocaleDateString("pt-BR")
          : "N/D",
        status: e.status,
        funcionarios: e.funcionarios.map(f => f.funcionario.nome),
      })),
      testes: aeronave.testes.map(t => ({
        tipo: t.tipo,
        resultado: t.resultado,
      })),
    }));

    res.json(relatorios);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao buscar relatórios" });
  }
});

export default router;

// src/routes/etapaRoutes.ts
import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { StatusEtapa } from "../enums/enums";

const prisma = new PrismaClient();
const router = Router();

// Função auxiliar para mapear funcionários
function mapEtapaFuncionarios(etapa: any) {
  return {
    ...etapa,
    prazo: etapa.prazo ? new Date(etapa.prazo).toLocaleDateString("pt-BR") : undefined,
    funcionarios: etapa.funcionarios.map((e: any) => e.funcionario)
  };
}

// ===============================
// GET /etapas -> listar todas
// ===============================
router.get("/", async (req, res) => {
  try {
    const etapas = await prisma.etapas.findMany({
      include: { funcionarios: { include: { funcionario: true } } }
    });

    const etapasComFuncionarios = etapas.map(mapEtapaFuncionarios);
    res.json(etapasComFuncionarios);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao carregar etapas." });
  }
});


// ========================================================
// GET /etapas/:nome/:aeronaveCodigo -> etapa específica
// ========================================================
router.get("/:nome/:aeronaveCodigo", async (req, res) => {
  const { nome, aeronaveCodigo } = req.params;
  try {
    const etapa = await prisma.etapas.findFirst({
      where: { nome, aeronaveCodigo },
      include: { funcionarios: { include: { funcionario: true } } }
    });

    if (!etapa) return res.status(404).json({ erro: "Etapa não encontrada." });

    res.json(mapEtapaFuncionarios(etapa));
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao buscar etapa." });
  }
});

// ============================================
// POST /etapas -> criar nova etapa
// ============================================
router.post("/", async (req, res) => {
  try {
    const { nome, prazo, aeronaveCodigo, funcionarios: funcionarioIds } = req.body;

    const existe = await prisma.etapas.findFirst({
      where: { nome, aeronaveCodigo }
    });
    if (existe) return res.status(400).json({ erro: "Etapa já existe para esta aeronave." });

    const etapa = await prisma.etapas.create({
      data: {
        nome,
        prazo: new Date(prazo),
        status: StatusEtapa.PENDENTE,
        aeronaveCodigo,
        funcionarios: {
          create: (funcionarioIds || []).map((id: string) => ({ funcionarioId: id }))
        }
      },
      include: { funcionarios: { include: { funcionario: true } } }
    });

    res.status(201).json(mapEtapaFuncionarios(etapa));
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao criar etapa." });
  }
});

// ============================================
// PATCH /etapas/iniciar/:nome/:aeronaveCodigo
// ============================================
router.patch("/iniciar/:nome/:aeronaveCodigo", async (req, res) => {
  const { nome, aeronaveCodigo } = req.params;

  const etapa = await prisma.etapas.findFirst({
    where: { nome, aeronaveCodigo },
    include: { funcionarios: { include: { funcionario: true } } }
  });
  if (!etapa) return res.status(404).json({ erro: "Etapa não encontrada." });
  if (etapa.status !== StatusEtapa.PENDENTE)
    return res.status(400).json({ erro: "Etapa não pode ser iniciada." });

  const etapaAtualizada = await prisma.etapas.update({
    where: { id: etapa.id },
    data: { status: StatusEtapa.EM_ANDAMENTO },
    include: { funcionarios: { include: { funcionario: true } } }
  });

  res.json(mapEtapaFuncionarios(etapaAtualizada));
});

// ============================================
// PATCH /etapas/finalizar/:nome/:aeronaveCodigo
// ============================================
router.patch("/finalizar/:nome/:aeronaveCodigo", async (req, res) => {
  const { nome, aeronaveCodigo } = req.params;

  const etapa = await prisma.etapas.findFirst({
    where: { nome, aeronaveCodigo },
    include: { funcionarios: { include: { funcionario: true } } }
  });
  if (!etapa) return res.status(404).json({ erro: "Etapa não encontrada." });
  if (etapa.status !== StatusEtapa.EM_ANDAMENTO)
    return res.status(400).json({ erro: "Etapa não pode ser finalizada." });

  const etapaAtualizada = await prisma.etapas.update({
    where: { id: etapa.id },
    data: { status: StatusEtapa.CONCLUIDA },
    include: { funcionarios: { include: { funcionario: true } } }
  });

  res.json(mapEtapaFuncionarios(etapaAtualizada));
});

// =======================================================
// PATCH /etapas/associarFuncionario/:nome/:aeronaveCodigo
// =======================================================
router.patch("/associarFuncionario/:nome/:aeronaveCodigo", async (req, res) => {
  const { nome, aeronaveCodigo } = req.params;
  const { funcionarioId } = req.body;

  const etapa = await prisma.etapas.findFirst({ where: { nome, aeronaveCodigo } });
  if (!etapa) return res.status(404).json({ erro: "Etapa não encontrada." });

  const funcionario = await prisma.funcionarios.findUnique({ where: { id: funcionarioId } });
  if (!funcionario) return res.status(404).json({ erro: "Funcionário não encontrado." });

  await prisma.etapa_funcionarios.create({ data: { etapaId: etapa.id, funcionarioId } });

  const etapaAtualizada = await prisma.etapas.findUnique({
    where: { id: etapa.id },
    include: { funcionarios: { include: { funcionario: true } } }
  });

  res.json(mapEtapaFuncionarios(etapaAtualizada));
});

export default router;

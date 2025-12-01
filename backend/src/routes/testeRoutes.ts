// src/routes/testeRoutes.ts
import { Router, Request, Response } from "express";
import { Teste } from "../models/Teste";
import { TipoTeste, ResultadoTeste } from "../enums/enums";

const router = Router();

// GET /testes -> listar todos os testes
router.get("/", async (req: Request, res: Response) => {
  try {
    const testes = await Teste.carregarTodos();
    res.json(testes);
  } catch (err) {
    console.error("Erro ao carregar testes:", err);
    res.status(500).json({ erro: "Erro ao carregar testes." });
  }
});

// GET /testes/aeronave/:codigo -> listar testes por aeronave
router.get("/aeronave/:codigo", async (req: Request, res: Response) => {
  try {
    const codigo = req.params.codigo;
    const testes = await Teste.carregarPorAeronave(codigo);
    res.json(testes);
  } catch (err) {
    console.error("Erro ao carregar testes por aeronave:", err);
    res.status(500).json({ erro: "Erro ao carregar testes por aeronave." });
  }
});

// POST /testes -> cadastrar novo teste
router.post("/", async (req: Request, res: Response) => {
  const { tipo, resultado, aeronaveCodigo } = req.body;

  // Validação de campos obrigatórios
  if (!tipo || !resultado || !aeronaveCodigo) {
    return res.status(400).json({ erro: "Campos obrigatórios faltando." });
  }

  // Validação dos enums
  if (!Object.values(TipoTeste).includes(tipo)) {
    return res.status(400).json({ erro: "Tipo de teste inválido." });
  }

  if (!Object.values(ResultadoTeste).includes(resultado)) {
    return res.status(400).json({ erro: "Resultado de teste inválido." });
  }

  try {
    const teste = new Teste(tipo as TipoTeste, resultado as ResultadoTeste, aeronaveCodigo);
    await teste.salvar(); // <- importante: usar await

    res.status(201).json(teste);
  } catch (err) {
    console.error("Erro ao salvar teste:", err);
    res.status(500).json({ erro: "Erro ao salvar teste." });
  }
});

export default router;

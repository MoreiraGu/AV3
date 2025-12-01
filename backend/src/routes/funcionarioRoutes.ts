import { Router } from "express";
import { Funcionario } from "../models/Funcionario";
import { NivelPermissao } from "../enums/enums";
import jwt from "jsonwebtoken";
import { SECRET } from "../config";
import { authorize } from "../middlewares/authorize";

const router = Router();

// =============================
// LISTAR TODOS (ADMIN)
// =============================
router.get("/", authorize("ADMINISTRADOR"), async (req, res) => {
  const funcionarios = await Funcionario.carregarTodos();

  const semSenha = funcionarios.map(f => {
    const { senha, ...resto } = f;
    return resto;
  });

  res.json(semSenha);
});

// =============================
// BUSCAR POR ID (OPERADOR+)
// =============================
router.get("/:id", authorize("OPERADOR"), async (req, res) => {
  const id = req.params.id;

  const funcionario = await Funcionario.buscarPorId(id);
  if (!funcionario)
    return res.status(404).json({ erro: "Funcionário não encontrado." });

  const { senha, ...resto } = funcionario;
  res.json(resto);
});

// =============================
// CADASTRAR NOVO FUNCIONÁRIO (ADMIN)
// =============================
router.post("/", authorize("ADMINISTRADOR"), async (req, res) => {
  const { id, nome, telefone, endereco, usuario, senha, nivelPermissao } = req.body;

  // Verificar duplicidade
  const existentes = await Funcionario.carregarTodos();
  if (existentes.some(f => f.id === id || f.usuario === usuario)) {
    return res.status(400).json({ erro: "ID ou usuário já existe." });
  }

  const funcionario = new Funcionario(
    id,
    nome,
    telefone || null,
    endereco || null,
    usuario,
    senha,
    nivelPermissao || NivelPermissao.OPERADOR
  );

  await funcionario.salvar();

  const { senha: _, ...resto } = funcionario;
  res.status(201).json(resto);
});

// =============================
// ATUALIZAR FUNCIONÁRIO (ADMIN)
// =============================
router.put("/:id", authorize("ADMINISTRADOR"), async (req, res) => {
  const id = req.params.id;

  const funcionario = await Funcionario.buscarPorId(id);
  if (!funcionario)
    return res.status(404).json({ erro: "Funcionário não encontrado." });

  const { nome, telefone, endereco, usuario, senha, nivelPermissao } = req.body;

  const atualizado = new Funcionario(
    id,
    nome ?? funcionario.nome,
    telefone ?? funcionario.telefone,
    endereco ?? funcionario.endereco,
    usuario ?? funcionario.usuario,
    senha ?? funcionario.senha,
    nivelPermissao ?? funcionario.nivelPermissao
  );

  await atualizado.salvar();

  const { senha: _, ...resto } = atualizado;
  res.json(resto);
});

// =============================
// LOGIN
// =============================
router.post("/login", async (req, res) => {
  const { usuario, senha } = req.body;

  const funcionario = await Funcionario.autenticar(usuario, senha);

  if (!funcionario) {
    return res.status(401).json({ erro: "Usuário ou senha incorretos." });
  }

  const token = jwt.sign(
    { id: funcionario.id, nivelPermissao: funcionario.nivelPermissao },
    SECRET,
    { expiresIn: "7d" }
  );

  const { senha: _, ...resto } = funcionario;
  res.json({ mensagem: "Autenticado com sucesso.", funcionario: resto, token });
});

// =============================
// DELETAR (ADMIN)
// =============================
router.delete("/:id", authorize("ADMINISTRADOR"), async (req, res) => {
  const id = req.params.id;

  try {
    await Funcionario.deletar(id);
    res.json({ mensagem: "Funcionário deletado com sucesso." });
  } catch {
    res.status(404).json({ erro: "Funcionário não encontrado." });
  }
});

export default router;

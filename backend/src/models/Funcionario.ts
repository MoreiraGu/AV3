// src/models/Funcionario.ts
import { PrismaClient } from "@prisma/client";
import { NivelPermissao } from "../enums/enums";

const prisma = new PrismaClient();

export class Funcionario {
  constructor(
    public id: string,
    public nome: string,
    public telefone: string | null,
    public endereco: string | null,
    public usuario: string | null,
    public senha: string | null,
    public nivelPermissao: NivelPermissao
  ) {}

  // ===============================
  // AUTENTICAÇÃO
  // ===============================
  static async autenticar(usuario: string, senha: string) {
    const funcionario = await prisma.funcionarios.findUnique({
      where: { usuario },
    });

    if (!funcionario) return null;
    if (funcionario.senha !== senha) return null;

    return funcionario;
  }

  // ===============================
  // SALVAR / ATUALIZAR
  // ===============================
  async salvar(): Promise<void> {
    await prisma.funcionarios.upsert({
      where: { id: this.id },
      update: {
        nome: this.nome,
        telefone: this.telefone,
        endereco: this.endereco,
        usuario: this.usuario,
        senha: this.senha,
        nivelPermissao: this.nivelPermissao,
      },
      create: {
        id: this.id,
        nome: this.nome,
        telefone: this.telefone,
        endereco: this.endereco,
        usuario: this.usuario,
        senha: this.senha,
        nivelPermissao: this.nivelPermissao,
      },
    });
  }

  // ===============================
  // LISTAR TODOS
  // ===============================
  static async carregarTodos() {
    return await prisma.funcionarios.findMany();
  }

  // ===============================
  // BUSCAR POR ID
  // ===============================
  static async buscarPorId(id: string) {
    return await prisma.funcionarios.findUnique({
      where: { id },
    });
  }

  // ===============================
  // DELETAR
  // ===============================
  static async deletar(id: string) {
    return await prisma.funcionarios.delete({
      where: { id },
    });
  }
}

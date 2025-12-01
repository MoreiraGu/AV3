// src/server.ts

import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { PrismaClient } from "@prisma/client";
import { NivelPermissao } from "./enums/enums";

// Rotas
import aeronaveRoutes from "./routes/aeronaveRoutes";
import funcionarioRoutes from "./routes/funcionarioRoutes";
import etapaRoutes from "./routes/etapaRoutes";
import pecaRoutes from "./routes/pecaRoutes";
import relatorioRoutes from "./routes/relatorioRoutes";
import testeRoutes from "./routes/testeRoutes";

const app = express();
const PORT = 3000;
const prisma = new PrismaClient();

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Rotas
app.use("/aeronaves", aeronaveRoutes);
app.use("/funcionarios", funcionarioRoutes);
app.use("/etapas", etapaRoutes);
app.use("/pecas", pecaRoutes);
app.use("/relatorios", relatorioRoutes);
app.use("/testes", testeRoutes);

// Rota raiz
app.get("/", (req, res) => {
  res.send("API Aerocode funcionando!");
});

// Função para criar admin caso não exista
async function seedAdmin() {
  const adminExistente = await prisma.funcionarios.findFirst({
    where: { nivelPermissao: NivelPermissao.ADMINISTRADOR },
  });

  if (!adminExistente) {
    await prisma.funcionarios.upsert({
      where: { id: "ADM001" },
      update: {},
      create: {
        id: "ADM001",
        nome: "Gerente de operações",
        endereco: "Python é bem melhor",
        usuario: "admin",
        senha: "admin123",
        nivelPermissao: NivelPermissao.ADMINISTRADOR,
      },
    });
    console.log("Admin criado com sucesso!");
  } else {
    console.log("Admin já existe, não será criado.");
  }
}


// Inicializar servidor
(async () => {
  try {
    await seedAdmin();
    app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
  } catch (err) {
    console.error("Erro ao iniciar servidor:", err);
  }
})();

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import MainLayout from "../components/MainLayout";
import RotaPrivada from "./RotaPrivada";
import NaoAutorizado from "../pages/NaoAutorizado";

// Aeronave
import AeronaveMenu from "../pages/Aeronave/AeronaveMenu";
import CadastroAeronave from "../pages/Aeronave/CadastroAeronave";
import ListarAeronave from "../pages/Aeronave/ListarAeronave";

// Funcionário
import FuncionarioMenu from "../pages/Funcionario/FuncionarioMenu";
import CadastroFuncionario from "../pages/Funcionario/CadastroFuncionario";
import ListarFuncionario from "../pages/Funcionario/ListarFuncionario";

// Etapa
import EtapaMenu from "../pages/Etapa/EtapaMenu";
import CadastroEtapa from "../pages/Etapa/CadastroEtapa";
import ListarEtapas from "../pages/Etapa/ListarEtapa";
import DetalhesEtapa from "../pages/Etapa/DetalhesEtapa";

// Peça
import PecaMenu from "../pages/Peca/PecaMenu";
import CadastroPeca from "../pages/Peca/CadastroPeca";
import ListarPeca from "../pages/Peca/ListarPeca";
import AtualizarStatusPeca from "../pages/Peca/AtualizarStatusPeca";

// Teste
import TesteMenu from "../pages/Teste/TesteMenu";
import RegistrarTeste from "../pages/Teste/RegistrarTeste";
import ListarTeste from "../pages/Teste/ListarTeste";

// Relatório
import RelatorioMenu from "../pages/Relatorio/RelatorioMenu";
import GerarRelatorio from "../pages/Relatorio/GerarRelatorio";
import ListarRelatorios from "../pages/Relatorio/ListarRelatorio";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* -------------------- OPERADOR -------------------- */}
        {/* Aeronave */}
        <Route path="/aeronave" element={
          <RotaPrivada nivelNecessario="OPERADOR">
            <MainLayout showSidebar><AeronaveMenu /></MainLayout>
          </RotaPrivada>
        } />
        <Route path="/aeronave/cadastrar" element={
          <RotaPrivada nivelNecessario="OPERADOR">
            <MainLayout showSidebar><CadastroAeronave /></MainLayout>
          </RotaPrivada>
        } />
        <Route path="/aeronave/listar" element={
          <RotaPrivada nivelNecessario="OPERADOR">
            <MainLayout showSidebar><ListarAeronave /></MainLayout>
          </RotaPrivada>
        } />

        {/* Peça */}
        <Route path="/peca" element={
          <RotaPrivada nivelNecessario="OPERADOR">
            <MainLayout showSidebar><PecaMenu /></MainLayout>
          </RotaPrivada>
        } />
        <Route path="/peca/cadastrar" element={
          <RotaPrivada nivelNecessario="OPERADOR">
            <MainLayout showSidebar><CadastroPeca /></MainLayout>
          </RotaPrivada>
        } />
        <Route path="/peca/listar" element={
          <RotaPrivada nivelNecessario="OPERADOR">
            <MainLayout showSidebar><ListarPeca /></MainLayout>
          </RotaPrivada>
        } />
       <Route path="/peca/detalhes/:nome/:aeronaveCodigo" element={
          <RotaPrivada nivelNecessario="OPERADOR">
            <MainLayout showSidebar><AtualizarStatusPeca /></MainLayout>
          </RotaPrivada>
        } />

        {/* Etapa */}
        <Route path="/etapa" element={
          <RotaPrivada nivelNecessario="OPERADOR">
            <MainLayout showSidebar><EtapaMenu /></MainLayout>
          </RotaPrivada>
        } />
        <Route path="/etapa/cadastrar" element={
          <RotaPrivada nivelNecessario="OPERADOR">
            <MainLayout showSidebar><CadastroEtapa /></MainLayout>
          </RotaPrivada>
        } />
        <Route path="/etapa/listar" element={
          <RotaPrivada nivelNecessario="OPERADOR">
            <MainLayout showSidebar><ListarEtapas /></MainLayout>
          </RotaPrivada>
        } />
        <Route path="/etapa/detalhes/:nome/:aeronaveCodigo" element={
          <RotaPrivada nivelNecessario="OPERADOR">
            <MainLayout showSidebar><DetalhesEtapa /></MainLayout>
          </RotaPrivada>
        } />

        {/* -------------------- ENGENHEIRO -------------------- */}
        {/* Teste */}
        <Route path="/teste" element={
          <RotaPrivada nivelNecessario="ENGENHEIRO">
            <MainLayout showSidebar><TesteMenu /></MainLayout>
          </RotaPrivada>
        } />
        <Route path="/teste/registrar" element={
          <RotaPrivada nivelNecessario="ENGENHEIRO">
            <MainLayout showSidebar><RegistrarTeste /></MainLayout>
          </RotaPrivada>
        } />
        <Route path="/teste/listar" element={
          <RotaPrivada nivelNecessario="ENGENHEIRO">
            <MainLayout showSidebar><ListarTeste /></MainLayout>
          </RotaPrivada>
        } />

        {/* Relatórios */}
        <Route path="/relatorio" element={
          <RotaPrivada nivelNecessario="ENGENHEIRO">
            <MainLayout><RelatorioMenu /></MainLayout>
          </RotaPrivada>
        } />
        <Route path="/relatorio/gerar" element={
          <RotaPrivada nivelNecessario="ENGENHEIRO">
            <MainLayout><GerarRelatorio /></MainLayout>
          </RotaPrivada>
        } />
        <Route path="/relatorio/listar" element={
          <RotaPrivada nivelNecessario="ENGENHEIRO">
            <MainLayout><ListarRelatorios /></MainLayout>
          </RotaPrivada>
        } />

        {/* -------------------- ADMINISTRADOR -------------------- */}
        {/* Funcionário */}
        <Route path="/funcionario" element={
          <RotaPrivada nivelNecessario="ADMINISTRADOR">
            <MainLayout><FuncionarioMenu /></MainLayout>
          </RotaPrivada>
        } />
        <Route path="/funcionario/cadastrar" element={
          <RotaPrivada nivelNecessario="ADMINISTRADOR">
            <MainLayout><CadastroFuncionario /></MainLayout>
          </RotaPrivada>
        } />
        <Route path="/funcionario/listar" element={
          <RotaPrivada nivelNecessario="ADMINISTRADOR">
            <MainLayout><ListarFuncionario /></MainLayout>
          </RotaPrivada>
        } />

        {/* -------------------- Página de não autorizado -------------------- */}
        <Route path="/nao-autorizado" element={
          <MainLayout showSidebar>
            <NaoAutorizado />
          </MainLayout>
        } />
      </Routes>
    </BrowserRouter>
  );
}

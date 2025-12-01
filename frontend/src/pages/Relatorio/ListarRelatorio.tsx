import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import "../../styles/relatorio.css";

export default function ListarRelatorios() {
  const navigate = useNavigate();
  const { token } = useContext(AppContext)!;

  const [relatorios, setRelatorios] = useState<any[]>([]);

  // Headers para autenticação, se houver token
  const headers: Record<string, string> = {};
  if (token) headers["Authorization"] = `Bearer ${token}`;

  useEffect(() => {
    const fetchRelatorios = async () => {
      try {
        const res = await fetch("http://localhost:3000/relatorios", { headers });
        if (!res.ok) throw new Error("Erro ao buscar relatórios");
        const data = await res.json();
        setRelatorios(data);
      } catch (error) {
        console.error("Erro ao buscar relatórios:", error);
        alert("Erro ao buscar relatórios.");
      }
    };

    fetchRelatorios();
  }, [token]);

  return (
    <div className="relatorio-container">
      <h1>Listar Relatórios</h1>

      {relatorios.length === 0 && <p>Nenhum relatório encontrado.</p>}

      {relatorios.map((relatorio, idx) => (
        <div key={idx} className="relatorio-detalhes">
          <h2>===== RELATÓRIO =====</h2>

          <p><strong>Aeronave:</strong> {relatorio.aeronave.codigo} - {relatorio.aeronave.modelo}</p>
          <p>
            <strong>Tipo:</strong> {relatorio.aeronave.tipo} | 
            <strong>Capacidade:</strong> {relatorio.aeronave.capacidade} | 
            <strong>Alcance:</strong> {relatorio.aeronave.alcance}
          </p>
          <p><strong>Data de Entrega:</strong> {relatorio.aeronave.dataEntrega}</p>
          <p>
            <strong>Cliente:</strong> {relatorio.aeronave.cliente.nome} | 
            <strong>Email:</strong> {relatorio.aeronave.cliente.email} | 
            <strong>Telefone:</strong> {relatorio.aeronave.cliente.telefone}
          </p>

          <h3>--- Peças ---</h3>
          {relatorio.pecas.length > 0
            ? relatorio.pecas.map((p: any, i: number) => (
                <p key={i}>
                  {i + 1}. {p.nome} | Tipo: {p.tipo} | Fornecedor: {p.fornecedor} | Status: {p.status}
                </p>
              ))
            : <p>Nenhuma peça</p>
          }

          <h3>--- Etapas ---</h3>
          {relatorio.etapas.length > 0
            ? relatorio.etapas.map((e: any, i: number) => (
                <p key={i}>
                  {i + 1}. {e.nome} | Prazo: {e.prazo} | Status: {e.status}<br />
                  Funcionários: {e.funcionarios.length > 0 ? e.funcionarios.join(", ") : "Nenhum"}
                </p>
              ))
            : <p>Nenhuma etapa</p>
          }

          <h3>--- Testes ---</h3>
          {relatorio.testes.length > 0
            ? relatorio.testes.map((t: any, i: number) => (
                <p key={i}>
                  {i + 1}. Tipo: {t.tipo} | Resultado: {t.resultado}
                </p>
              ))
            : <p>Nenhum teste</p>
          }
        </div>
      ))}

      <div className="relatorio-botoes">
        <button onClick={() => navigate("/relatorio")}>Voltar</button>
      </div>
    </div>
  );
}

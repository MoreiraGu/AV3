import React, { useEffect, useState } from "react";
import { Aeronave } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import "../../styles/relatorio.css";

export default function GerarRelatorio() {
  const navigate = useNavigate();
  const [aeronaves, setAeronaves] = useState<Aeronave[]>([]);
  const [aeronaveSelecionada, setAeronaveSelecionada] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/aeronaves")
      .then(res => res.json())
      .then(setAeronaves)
      .catch(err => console.error(err));
  }, []);

  const gerarRelatorio = async () => {
    if (!aeronaveSelecionada) return alert("Selecione uma aeronave!");

    try {
      const res = await fetch("http://localhost:3000/relatorios/gerar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ codigoAeronave: aeronaveSelecionada })
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.erro || "Erro ao gerar relatório");
      }

      const data = await res.json();
      alert("Relatório gerado com sucesso!");
      console.log("Conteúdo do relatório gerado:", data.relatorio);
    } catch (err: any) {
      console.error(err);
      alert(`Falha ao gerar relatório: ${err.message}`);
    }
  };

  return (
    <div className="relatorio-container">
      <h1>Gerar Relatório</h1>

      <select
        value={aeronaveSelecionada}
        onChange={e => setAeronaveSelecionada(e.target.value)}
      >
        <option value="">Selecione a Aeronave</option>
        {aeronaves.map(a => (
          <option key={a.codigo} value={a.codigo}>
            {a.codigo} - {a.modelo}
          </option>
        ))}
      </select>

      <div className="relatorio-botoes">
        <button onClick={gerarRelatorio}>Gerar Relatório</button>
        <button onClick={() => navigate("/relatorio")}>Voltar</button>
      </div>
    </div>
  );
}

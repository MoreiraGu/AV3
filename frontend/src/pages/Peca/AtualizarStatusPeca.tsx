import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import "../../styles/peca.css";

const API_URL = "http://localhost:3000/pecas";
const API_AERONAVES = "http://localhost:3000/aeronaves";

export default function AtualizarStatusPeca() {
  // Recebendo nome e aeronaveCodigo via rota
  const { nome, aeronaveCodigo } = useParams();
  const navigate = useNavigate();
  const { token } = useContext(AppContext)!;

  const [peca, setPeca] = useState<any>(null);
  const [aeronaves, setAeronaves] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    async function fetchData() {
      try {
        setLoading(true);

        // Buscar peça específica usando nome e aeronaveCodigo
        const pecasRes = await axios.get(`${API_URL}/buscar`, {
          params: { nome, aeronaveCodigo },
          headers: { Authorization: `Bearer ${token}` },
        });

        if (pecasRes.data.length === 0) {
          setPeca(null);
        } else {
          setPeca(pecasRes.data[0]);
        }

        // Buscar todas as aeronaves para mostrar modelo
        const aeroRes = await axios.get(API_AERONAVES, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAeronaves(aeroRes.data);

        setLoading(false);
      } catch (err) {
        console.error(err);
        alert("Erro ao carregar dados do backend.");
        setLoading(false);
      }
    }

    fetchData();
  }, [nome, aeronaveCodigo, token, navigate]);

  if (loading) return <p>Carregando...</p>;
  if (!peca) return <p>Peça não encontrada</p>;

  const getAeronaveModelo = (codigo: string) => {
    const a = aeronaves.find(a => a.codigo === codigo);
    return a ? a.modelo : "Desconhecida";
  };

  const handleStatusChange = async (novoStatus: string) => {
    try {
      const res = await axios.patch(
        `${API_URL}/status`,
        {
          nome: peca.nome,
          aeronaveCodigo: peca.aeronaveCodigo,
          novoStatus
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setPeca(res.data.peca); // <-- aqui pegamos apenas o objeto peça
    } catch (err) {
      console.error(err);
      alert("Erro ao atualizar status da peça.");
    }
  };

  return (
    <div className="peca-container">
      <h1>Detalhes da Peça</h1>
      <p><strong>Nome:</strong> {peca.nome}</p>
      <p><strong>Tipo:</strong> {peca.tipo}</p>
      <p><strong>Fornecedor:</strong> {peca.fornecedor}</p>
      <p><strong>Aeronave:</strong> {getAeronaveModelo(peca.aeronaveCodigo)}</p>
      <p><strong>Status:</strong> {peca.status}</p>

      {peca.status === "EM_PRODUCAO" && (
        <button onClick={() => handleStatusChange("EM_TRANSPORTE")}>
          Enviar para Transporte
        </button>
      )}
      {peca.status === "EM_TRANSPORTE" && (
        <button onClick={() => handleStatusChange("PRONTA")}>
          Marcar como Pronta
        </button>
      )}

      <button onClick={() => navigate("/peca/listar")}>Voltar</button>
    </div>
  );
}

import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import "../../styles/peca.css";

const API_PECAS = "http://localhost:3000/pecas";
const API_AERONAVES = "http://localhost:3000/aeronaves";

export default function ListarPeca() {
  const navigate = useNavigate();
  const { token } = useContext(AppContext)!;

  const [pecas, setPecas] = useState<any[]>([]);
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

        // Buscar peças
        const pecasRes = await axios.get(API_PECAS, {
          headers: { Authorization: `Bearer ${token}` },
        });

        // Buscar aeronaves
        const aeroRes = await axios.get(API_AERONAVES, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setPecas(pecasRes.data);
        setAeronaves(aeroRes.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
        alert("Erro ao buscar dados.");
      }
    }

    fetchData();
  }, [token, navigate]);

  const getAeronaveModelo = (codigo: string) => {
    const a = aeronaves.find(a => a.codigo === codigo);
    return a ? a.modelo : "Desconhecida";
  };

  const handleDoubleClick = (peca: any) => {
    // Navegação para detalhes usando nome e aeronaveCodigo
    navigate(`/peca/detalhes/${peca.nome}/${peca.aeronaveCodigo}`);
  };

  if (loading) return <p>Carregando...</p>;

  return (
    <div className="peca-container">
      <h1>Listagem de Peças</h1>
      {pecas.length === 0 ? (
        <p>Nenhuma peça cadastrada.</p>
      ) : (
        <table border={1} cellPadding={5}>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Tipo</th>
              <th>Fornecedor</th>
              <th>Aeronave</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {pecas.map((peca, index) => (
              <tr
                key={index}
                style={{ cursor: "pointer" }}
                onDoubleClick={() => handleDoubleClick(peca)}
              >
                <td>{peca.nome}</td>
                <td>{peca.tipo}</td>
                <td>{peca.fornecedor}</td>
                <td>{getAeronaveModelo(peca.aeronaveCodigo)}</td>
                <td>{peca.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div className="botoes">
        <button onClick={() => navigate("/peca")}>Voltar</button>
      </div>
    </div>
  );
}

import { useNavigate } from "react-router-dom";
import "../../styles/menu.css";

export default function EtapaMenu() {
  const navigate = useNavigate();

  return (
    <div className="menu-container">
      <h1 className="menu-title">Menu Etapas</h1>
      <div className="menu-buttons">
        <button onClick={() => navigate("/etapa/cadastrar")}>Cadastrar Etapa</button>
        <button onClick={() => navigate("/etapa/listar")}>Listar Etapas</button>
      </div>
    </div>
  );
}
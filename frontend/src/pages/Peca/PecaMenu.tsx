import { useNavigate } from "react-router-dom";
import "../../styles/menu.css";

export default function PecaMenu() {
  const navigate = useNavigate();

  return (
    <div className="menu-container">
      <h1 className="menu-title">Menu Peças</h1>
      <div className="menu-buttons">
        <button onClick={() => navigate("/peca/cadastrar")}>Cadastrar Peça</button>
        <button onClick={() => navigate("/peca/listar")}>Listar Peças</button>
      </div>
    </div>
  );
}
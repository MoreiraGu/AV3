import { useNavigate } from "react-router-dom";
import "../../styles/menu.css";

export default function TesteMenu() {
  const navigate = useNavigate();

  return (
    <div className="menu-container">
      <h1 className="menu-title">Menu de Testes</h1>
      <div className="menu-buttons">
        <button onClick={() => navigate("/teste/registrar")}>Cadastrar Teste</button>
        <button onClick={() => navigate("/teste/listar")}>Listar Testes</button>
      </div>
    </div>
  );
}
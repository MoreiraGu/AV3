import { useNavigate } from "react-router-dom";
import "../../styles/menu.css";

export default function AeronaveMenu() {
  const navigate = useNavigate();

  return (
    <div className="menu-container">
      <h1 className="menu-title">Menu Aeronave</h1>
      <div className="menu-buttons">
        <button onClick={() => navigate("/aeronave/cadastrar")}>Cadastrar Aeronave</button>
        <button onClick={() => navigate("/aeronave/listar")}>Listar Aeronaves</button>
      </div>
    </div>
  );
}
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import "../styles/navbar.css";

interface NavbarProps {
  titulo: string;
}

export default function Navbar({ titulo }: NavbarProps) {
  const navigate = useNavigate();
  const { setUsuarioLogado } = useContext(AppContext)!;

  const handleLogout = () => {
    // Limpar dados do usuário e token
    localStorage.removeItem("token");
    localStorage.removeItem("nivelPermissao");
    localStorage.removeItem("usuario");
    setUsuarioLogado(null);

    navigate("/"); // redireciona para tela de login
  };

  return (
    <nav className="navbar">
      <div className="navbar-title">{titulo}</div>
      <div className="navbar-links">
        <Link to="/aeronave" className="navbar-link">Aeronave</Link>
        <Link to="/funcionario" className="navbar-link">Funcionário</Link>
        <Link to="/relatorio" className="navbar-link">Relatório</Link>
        <button className="navbar-link logout-button" onClick={handleLogout}>
          Sair
        </button>
      </div>
    </nav>
  );
}

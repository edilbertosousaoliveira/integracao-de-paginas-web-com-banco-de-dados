import { Link } from 'react-router-dom';

export default function Navegacao() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-black">
      <div className="container-fluid">
        <div className="navbar-nav">
          <Link className="nav-link" to="/">Catálogo</Link>
          <Link className="nav-link" to="/dados">Novo</Link>
        </div>
      </div>
    </nav>
  );
}
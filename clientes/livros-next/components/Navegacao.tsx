import Link from 'next/link';

export default function Navegacao() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-black">
            <div className="container-fluid">
                <div className="navbar-nav">
                    <Link className="nav-link" href="/LivroLista">Catálogo</Link>
                    <Link className="nav-link" href="/LivroDados">Novo</Link>
                </div>
            </div>
        </nav>
    );
}
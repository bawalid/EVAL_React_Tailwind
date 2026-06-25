import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="border-b border-line bg-white">
      <nav className="lux-container flex min-h-20 items-center justify-between gap-6">
        <Link to="/" className="font-display text-2xl font-bold text-ink">
          Lux Eval
        </Link>

        <div className="flex items-center gap-5 text-xs font-semibold uppercase tracking-[0.18em] text-graphite">
          <Link to="/" className="hover:text-ink">
            Accueil
          </Link>
          <Link to="/products" className="hover:text-ink">
            Produits
          </Link>
          <Link to="/contact" className="hover:text-ink">
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

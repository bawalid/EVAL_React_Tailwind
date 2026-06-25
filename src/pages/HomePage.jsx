import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="lux-container py-16">
      <p className="text-sm uppercase tracking-[0.22em] text-gold">Evaluation React Tailwind</p>

      <h1 className="mt-4 max-w-3xl font-display text-5xl text-ink">
        Construire une mini boutique de montres en React
      </h1>

      <p className="mt-5 max-w-2xl leading-8 text-graphite">
        Votre mission est de completer une interface e-commerce simple avec React,
        React Router, props, useState, useEffect et Tailwind CSS.
      </p>

      <Link to="/products" className="lux-button-primary mt-8">
        Voir les produits
      </Link>
    </section>
  );
}

export default HomePage;

import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 rounded-2xl p-6 shadow-2xl mt-6 text-gray-300 ">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

        {/* Info institucional */}
        <div className="text-center md:text-left">
          <h2 className="text-lg font-semibold text-white">
            Diplomatura en Desarrollo full stack – Nodo Tecnológica Catamarca
          </h2>
          <p className="text-sm text-gray-400">
            Proyecto del Sprint 5 – Sistema de Punto de Venta - Braian Salavarria
          </p>
        </div>

        {/* Contacto */}
        <div className="text-center md:text-right">
          <p className="text-gray-400 text-sm">Contacto</p>
          <a
            href="https://www.linkedin.com/in/braian-salavarria-688aaa251/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 font-medium hover:text-blue-300 transition-colors"
          >
            Mi LinkedIn
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

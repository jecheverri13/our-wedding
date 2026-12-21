import React from 'react';

const RESERVED_COLORS = [
  { name: 'blanco', left: '11.9%' },
  { name: 'arena', left: '27.6%' },
  { name: 'terracota', left: '43.8%' },
  { name: 'rojo', left: '59.1%' },
  { name: 'marfil', left: '75%' },
  { name: 'hueso', left: '90.8%' },
];

export default function DressCode() {
  return (
    <section id="vestimenta" className="editorial-flow-section dresscode-flow">
      <div className="flow-header reveal-on-scroll reveal-fade-up">
        <span className="flow-eyebrow font-sans">CÓDIGO DE VESTIMENTA</span>
        <h2 className="dresscode-heading font-serif">Atuendo Formal</h2>
      </div>

      {/* Detalle elegante de Traje Formal */}
      <div className="dresscode-formal-container reveal-on-scroll reveal-scale reveal-delay-100">
        {/* Ilustración artesanal en acuarela de los novios en atuendo formal */}
        <div className="dresscode-couple-illustration-wrap">
          <img
            src="/images/novios-atuendo-formal.png?v=2"
            alt="Ilustración de los novios en atuendo formal"
            className="dresscode-couple-illustration"
            loading="lazy"
          />
        </div>
      </div>

      {/* Reserva exclusiva de colores para los novios (Guirnalda en acuarela + Tailwind) */}
      <div
        className="reveal-on-scroll reveal-fade-up reveal-delay-200 relative mx-auto mt-6 w-full max-w-[540px] select-none"
        aria-label="Los novios se reservan los colores: blanco, arena, terracota, rojo, marfil y hueso"
      >
        {/* Título centrado sobre la hilera de hojas */}
        <div className="mb-3 text-center">
          <p className="font-sans text-[clamp(0.62rem,2.4vw,0.84rem)] font-medium uppercase leading-[1.45] tracking-[0.18em] text-[#8C4A33]">
            LOS NOVIOS SE RESERVAN
            <br />
            LOS COLORES:
          </p>
        </div>

        {/* Ilustración botánica en acuarela con fondo transparente sobre el papel artesanal */}
        <div className="relative w-full">
          <img
            src="/images/hojas-colores-reservados.png?v=2"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none block h-auto w-full object-contain"
          />

          {/* Etiquetas caligráficas centradas debajo de cada hoja */}
          <ul className="relative mt-1.5 h-[1.4em] w-full list-none text-[clamp(0.72rem,2.9vw,1.08rem)]">
            {RESERVED_COLORS.map((color) => (
              <li
                key={color.name}
                style={{ left: color.left }}
                className="absolute top-0 -translate-x-1/2"
              >
                <span className="block whitespace-nowrap font-serif italic font-semibold leading-none tracking-[0.01em] text-[#2C221E] [text-shadow:0_1px_2px_rgba(255,253,249,0.6)]">
                  {color.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flow-divider reveal-on-scroll reveal-fade-up reveal-delay-300">
        <span className="flow-divider-symbol">✦</span>
      </div>
    </section>
  );
}

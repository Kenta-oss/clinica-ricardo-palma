import "./SeccionesFigma.css";

function SeccionesFigma({
  articulos,
  textoBuscar,
  setTextoBuscar,
  onIrMaternidad,
  onIrAgendar
}) {
  return (
    <div className="contenedor-figma">
      {/* BLOQUE MATERNIDAD */}
      <section className="bloque-maternidad-rosa">
        <div className="maternidad-izq">
          <h2>
            Vive tu Maternidad con la
            <br />
            tranquilidad de estar en las
          </h2>
          <div className="maternidad-sub-rosa">Mejores manos</div>
          <p>
            En la Clínica Ricardo Palma, acompañamos cada etapa de tu embarazo con
            tecnología de vanguardia, atención personalizada y un equipo médico
            especializado que cuida de ti y tu bebé antes, durante y después del parto.
          </p>
          <button
            type="button"
            className="btn-maternidad-blanco"
            onClick={onIrMaternidad}
          >
            Conoce los paquetes →
          </button>
        </div>

        <div className="maternidad-der">
          <img
            src="/img/maternidad.jpeg"
            alt="Doctora y paciente embarazada"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
      </section>

      {/* BANNER TURQUESA ENCUENTRA A TU MÉDICO */}
      <section className="banner-encuentra-medico">
        <div className="doctor-foto-banner">
          <img
            src="/img/doctor-banner.jpeg"
            alt="Médico especialista"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        <div>
          <div className="tarjeta-buscador-banner">
            <div className="tarjeta-buscador-top">🩺 Encuentra a tu médico</div>
            <div className="tarjeta-buscador-body">
              Busca por nombre o especialidad
            </div>
          </div>

          <div className="input-banner-wrap">
            <input
              type="text"
              className="input-banner-medico"
              placeholder="🔍 Buscar médico o especialidad..."
              value={textoBuscar}
              onChange={(e) => setTextoBuscar(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") onIrAgendar();
              }}
            />
          </div>
        </div>
      </section>

      {/* 3 ARTÍCULOS DE SALUD */}
      <section className="grid-articulos-salud">
        {articulos.map((art) => (
          <article key={art.id} className="card-articulo">
            <img
              src={art.img}
              alt={art.titulo}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="articulo-cuerpo">
              <div className="articulo-meta">
                <span
                  className={
                    art.categoria === "Otros Salud" ? "pill-cat azul" : "pill-cat"
                  }
                >
                  {art.categoria}
                </span>
                <span>{art.fecha}</span>
              </div>
              <h4>{art.titulo}</h4>
              <p>{art.resumen}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default SeccionesFigma;
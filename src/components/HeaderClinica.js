import "./HeaderClinica.css";

function HeaderClinica() {
  return (
    <>
      <div className="barra-arriba">
        <span>Central: (01) 224-2224 • Emergencias</span>
        <span>San Isidro • Plaza Lima Sur</span>
      </div>

      <header className="header-crp">
        <div className="marca-crp">
          <div className="cruz-crp">+</div>
          <div>
            <div className="titulo-marca">CLÍNICA RICARDO PALMA</div>
            <div className="subtitulo-marca">Citas en línea</div>
          </div>
        </div>

        <nav className="menu-crp">
          <span>Especialidades</span>
          <span>Médicos</span>
          <span>Sedes</span>
          <span>Seguros</span>
        </nav>
      </header>

      <section className="banner-crp">
        <h1>Reserva tu cita médica</h1>
        <p>Busca tu especialidad, elige una sede y separa tu turno disponible.</p>
      </section>
    </>
  );
}

export default HeaderClinica;
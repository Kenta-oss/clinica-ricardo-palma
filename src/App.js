import { useCallback, useEffect, useMemo, useReducer, useState } from "react";
import "./App.css";
import {
  articulosSalud,
  doctoresBackup,
  especialidadesList,
  sedesClinica,
  turnosDisponibles
} from "./data/datosClinica";
import HeaderClinica from "./components/HeaderClinica";
import SeccionesFigma from "./components/SeccionesFigma";
import BuscadorDoctores from "./components/BuscadorDoctores";
import CardDoctor from "./components/CardDoctor";
import PanelReserva from "./components/PanelReserva";

const initReserva = {
  seleccion: null,
  registrada: false,
  pacienteInfo: null
};

function reducerReserva(state, action) {
  switch (action.type) {
    case "ELEGIR_HORA":
      return { seleccion: action.payload, registrada: false, pacienteInfo: null };
    case "GUARDAR_CITA":
      return { ...state, registrada: true, pacienteInfo: action.payload };
    case "RESET":
      return initReserva;
    default:
      return state;
  }
}

function App() {
  const [doctores, setDoctores] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [espElegida, setEspElegida] = useState("Todas");
  const [sedeElegida, setSedeElegida] = useState("Todas");
  const [textoBuscar, setTextoBuscar] = useState("");
  const [idioma, setIdioma] = useState("es");
  const [altoContraste, setAltoContraste] = useState(false);
  const [reserva, dispatch] = useReducer(reducerReserva, initReserva);

  useEffect(() => {
    document.body.className = altoContraste ? "modo-alto-contraste" : "";
  }, [altoContraste]);

  useEffect(() => {
    let activo = true;

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((r) => r.json())
      .then((data) => {
        if (!activo) return;
        const esps = especialidadesList.filter((x) => x !== "Todas");
        const sedes = sedesClinica.filter((x) => x !== "Todas");

        const armados = data.slice(0, 8).map((u, i) => ({
          id: u.id,
          nombre: (i % 2 === 0 ? "Dr. " : "Dra. ") + u.name,
          especialidad: esps[i % esps.length],
          sede: sedes[i % sedes.length],
          cmp: "0" + (45000 + u.id * 317),
          validacionWeb: i % 3 !== 0,
          horas: turnosDisponibles[i % turnosDisponibles.length]
        }));

        setDoctores(armados);
        setCargando(false);
      })
      .catch(() => {
        if (!activo) return;
        setDoctores(doctoresBackup);
        setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, []);

  const doctoresFiltrados = useMemo(() => {
    const q = textoBuscar.trim().toLowerCase();
    return doctores.filter((d) => {
      const pasaEsp = espElegida === "Todas" || d.especialidad === espElegida;
      const pasaSede = sedeElegida === "Todas" || d.sede === sedeElegida;
      const pasaTexto =
        !q ||
        d.nombre.toLowerCase().includes(q) ||
        d.especialidad.toLowerCase().includes(q);
      return pasaEsp && pasaSede && pasaTexto;
    });
  }, [doctores, espElegida, sedeElegida, textoBuscar]);

  const alElegirHora = useCallback((datosCita) => {
    dispatch({ type: "ELEGIR_HORA", payload: datosCita });
  }, []);

  const alConfirmarCita = useCallback((infoPaciente) => {
    dispatch({ type: "GUARDAR_CITA", payload: infoPaciente });
  }, []);

  const alResetear = useCallback(() => {
    dispatch({ type: "RESET" });
  }, []);

  function bajarAReserva() {
    const sec = document.getElementById("apartado-reserva-cita");
    if (sec) sec.scrollIntoView({ behavior: "smooth" });
  }

  function irAMaternidad() {
    setEspElegida("Maternidad");
    bajarAReserva();
  }

  return (
    <div className="pagina-crp">
      <HeaderClinica
        idioma={idioma}
        setIdioma={setIdioma}
        altoContraste={altoContraste}
        setAltoContraste={setAltoContraste}
        textoBuscar={textoBuscar}
        setTextoBuscar={setTextoBuscar}
        onIrAgendar={bajarAReserva}
      />

      <SeccionesFigma
        articulos={articulosSalud}
        textoBuscar={textoBuscar}
        setTextoBuscar={setTextoBuscar}
        onIrMaternidad={irAMaternidad}
        onIrAgendar={bajarAReserva}
      />

      <section id="apartado-reserva-cita" className="apartado-reserva-figma">
        <div className="cabecera-reserva-azul">
          <div>
            <h2>Reserva tu cita médica</h2>
            <p>
              Busca tu especialidad, elige una sede y separa tu turno disponible.
            </p>
          </div>
          <span className="badge-clinica-azul">+ CLÍNICA RICARDO PALMA</span>
        </div>

        <div className="cuerpo-reserva-caja">
          <BuscadorDoctores
            especialidades={especialidadesList}
            sedes={sedesClinica}
            espElegida={espElegida}
            setEspElegida={setEspElegida}
            sedeElegida={sedeElegida}
            setSedeElegida={setSedeElegida}
            textoBuscar={textoBuscar}
            setTextoBuscar={setTextoBuscar}
          />

          <div className="layout-reserva-lado">
            <div className="lista-doctores-col">
              {cargando ? (
                <div className="card-doc">Cargando doctores...</div>
              ) : doctoresFiltrados.length === 0 ? (
                <div className="card-doc">
                  No hay doctores con esos filtros.
                </div>
              ) : (
                doctoresFiltrados.map((doc) => (
                  <CardDoctor
                    key={doc.id}
                    doc={doc}
                    citaActual={reserva.seleccion}
                    alElegirHora={alElegirHora}
                  />
                ))
              )}
            </div>

            <aside className="columna-tu-cita">
              <PanelReserva
                cita={reserva.seleccion}
                lista={reserva.registrada}
                onConfirmar={alConfirmarCita}
                onReset={alResetear}
              />
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
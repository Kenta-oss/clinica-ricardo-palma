import { memo } from "react";
import "./CardDoctor.css";

function CardDoctor({ doc, citaActual, alElegirHora }) {
  return (
    <article className="card-doc">
      <div className="card-doc-top">
        <div>
          <span className="tag-esp">{doc.especialidad}</span>
          <h3 className="nombre-doc">{doc.nombre}</h3>
          <p className="info-doc">
            CMP {doc.cmp} • {doc.sede}
          </p>
        </div>

        <span
          className={
            doc.validacionWeb ? "estado-seguro ok" : "estado-seguro presencial"
          }
        >
          {doc.validacionWeb ? "Seguro online" : "Admisión"}
        </span>
      </div>

      <span className="label-horas">Horarios disponibles:</span>
      <div className="botones-horas">
        {doc.horas.map((h) => {
          const marcada =
            citaActual && citaActual.docId === doc.id && citaActual.hora === h;

          return (
            <button
              key={h}
              type="button"
              className={marcada ? "btn-hora elegida" : "btn-hora"}
              onClick={() =>
                alElegirHora({
                  docId: doc.id,
                  doctor: doc.nombre,
                  especialidad: doc.especialidad,
                  sede: doc.sede,
                  validacionWeb: doc.validacionWeb,
                  hora: h
                })
              }
            >
              {h}
            </button>
          );
        })}
      </div>
    </article>
  );
}

export default memo(CardDoctor);
import { useState } from "react";
import "./PanelReserva.css";

function PanelReserva({ cita, lista, onConfirmar, onReset }) {
  const [dni, setDni] = useState("");
  const [nombrePaciente, setNombrePaciente] = useState("");
  const [cobertura, setCobertura] = useState("Particular");
  const [errorForm, setErrorForm] = useState("");

  if (!cita) {
    return (
      <div className="panel-reserva">
        <h3>Tu cita</h3>
        <p className="info-doc">
          Selecciona un médico y un horario para llenar tus datos.
        </p>
      </div>
    );
  }

  function enviarReserva(e) {
    e.preventDefault();
    if (dni.trim().length !== 8 || nombrePaciente.trim() === "") {
      setErrorForm("Completa un DNI de 8 dígitos y tu nombre.");
      return;
    }
    setErrorForm("");
    onConfirmar({
      dni: dni.trim(),
      paciente: nombrePaciente.trim(),
      cobertura
    });
  }

  function limpiarTodo() {
    setDni("");
    setNombrePaciente("");
    setCobertura("Particular");
    setErrorForm("");
    onReset();
  }

  return (
    <div className="panel-reserva">
      <h3>Resumen de cita</h3>

      <div className="resumen-caja">
        <p><strong>Médico:</strong> {cita.doctor}</p>
        <p><strong>Especialidad:</strong> {cita.especialidad}</p>
        <p><strong>Sede:</strong> {cita.sede}</p>
        <p><strong>Hora:</strong> {cita.hora}</p>
      </div>

      {!cita.validacionWeb && cobertura !== "Particular" && (
        <div className="aviso-admision">
          Para este médico debes validar tu seguro en admisión antes de la hora.
        </div>
      )}

      {lista ? (
        <div className="cita-lista-box">
          <strong>Cita registrada</strong>
          <p style={{ margin: "6px 0 0" }}>
            {nombrePaciente} (DNI {dni}) - {cobertura}
          </p>
          <button type="button" className="btn-otra" onClick={limpiarTodo}>
            Nueva reserva
          </button>
        </div>
      ) : (
        <form className="form-cita" onSubmit={enviarReserva}>
          <input
            type="text"
            maxLength={8}
            placeholder="DNI (8 números)"
            value={dni}
            onChange={(e) => setDni(e.target.value.replace(/\D/g, ""))}
          />
          <input
            type="text"
            placeholder="Nombre completo del paciente"
            value={nombrePaciente}
            onChange={(e) => setNombrePaciente(e.target.value)}
          />
          <select
            value={cobertura}
            onChange={(e) => setCobertura(e.target.value)}
          >
            <option value="Particular">Particular</option>
            <option value="Seguro / EPS">Seguro / EPS</option>
            <option value="PlanSalud">PlanSalud CRP</option>
          </select>

          {errorForm && <span className="error-msg">{errorForm}</span>}

          <div className="fila-botones">
            <button type="submit" className="btn-confirmar">
              Reservar
            </button>
            <button type="button" className="btn-cancelar" onClick={limpiarTodo}>
              Limpiar
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default PanelReserva;
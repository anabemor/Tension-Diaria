import { useState } from "react";
import { createRegistro } from "../utils/types";
import { saveRegistro } from "../services/storage";

export default function Formulario() {
  const [form, setForm] = useState({
    sistolica: "",
    diastolica: "",
    pulsaciones: "",
  });

  const [mensaje, setMensaje] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { sistolica, diastolica, pulsaciones } = form;

    if (!sistolica || !diastolica || !pulsaciones) {
      setMensaje("⚠️ Completa todos los campos");
      return;
    }

    const nuevo = createRegistro(form);
    saveRegistro(nuevo);

    setForm({
      sistolica: "",
      diastolica: "",
      pulsaciones: "",
    });

    setMensaje("✅ Registro guardado correctamente");

    setTimeout(() => setMensaje(""), 3000);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-lg space-y-5"
      >
        <h2 className="text-2xl font-bold text-center">
          Registrar tensión
        </h2>

        {/* Sistólica */}
        <div>
          <label className="block text-lg font-semibold mb-1">
            Sistólica
          </label>
          <input
            type="number"
            name="sistolica"
            value={form.sistolica}
            onChange={handleChange}
            className="w-full p-4 text-xl border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Diastólica */}
        <div>
          <label className="block text-lg font-semibold mb-1">
            Diastólica
          </label>
          <input
            type="number"
            name="diastolica"
            value={form.diastolica}
            onChange={handleChange}
            className="w-full p-4 text-xl border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Pulsaciones */}
        <div>
          <label className="block text-lg font-semibold mb-1">
            Pulsaciones
          </label>
          <input
            type="number"
            name="pulsaciones"
            value={form.pulsaciones}
            onChange={handleChange}
            className="w-full p-4 text-xl border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Botón */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white text-xl font-bold py-4 rounded-xl active:scale-95 transition"
        >
          Guardar
        </button>

        {/* Mensaje */}
        {mensaje && (
          <div className="text-center text-lg font-medium">
            {mensaje}
          </div>
        )}
      </form>
    </div>
  );
}
import { useEffect, useState } from "react";
import { getRegistros } from "../services/storage";
import jsPDF from "jspdf";
import "jspdf-autotable";

export default function Historial() {
  const [registros, setRegistros] = useState([]);
  const [filtro, setFiltro] = useState({ inicio: "", fin: "" });
  const [filtrados, setFiltrados] = useState([]);

  useEffect(() => {
    const data = getRegistros();
    data.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    setRegistros(data);
    setFiltrados(data);
  }, []);

  useEffect(() => {
    let result = registros;
    if (filtro.inicio) {
      result = result.filter(r => new Date(r.fecha) >= new Date(filtro.inicio));
    }
    if (filtro.fin) {
      result = result.filter(r => new Date(r.fecha) <= new Date(filtro.fin));
    }
    setFiltrados(result);
  }, [filtro, registros]);

  const handleChange = (e) => {
    setFiltro({ ...filtro, [e.target.name]: e.target.value });
  };

  const exportPDF = () => {
    if (filtrados.length === 0) {
      alert("No hay registros para exportar en este rango");
      return;
    }

    const doc = new jsPDF("p", "mm", "a4");
    doc.setFontSize(18);
    doc.text("Historial de Tensión Arterial", 105, 15, { align: "center" });

    const tableData = filtrados.map((r) => [
      new Date(r.fecha).toLocaleString(),
      r.sistolica,
      r.diastolica,
      r.pulsaciones,
    ]);

    doc.autoTable({
      startY: 25,
      head: [["Fecha", "Sistólica", "Diastólica", "Pulsaciones"]],
      body: tableData,
      headStyles: { fillColor: [144, 202, 249], textColor: 0, fontSize: 12 },
      bodyStyles: { fontSize: 11 },
      alternateRowStyles: { fillColor: [240, 248, 255] },
      styles: { cellPadding: 3 },
      margin: { left: 10, right: 10 },
    });

    doc.save("historial_tension.pdf");
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-4 bg-white rounded-2xl shadow-lg space-y-4">
      <h2 className="text-2xl font-bold text-center mb-4">Historial de registros</h2>

      {/* Filtros */}
      <div className="flex justify-between gap-2 mb-4">
        <div className="flex flex-col">
          <label className="text-sm font-semibold">Inicio</label>
          <input
            type="date"
            name="inicio"
            value={filtro.inicio}
            onChange={handleChange}
            className="p-2 border rounded"
          />
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-semibold">Fin</label>
          <input
            type="date"
            name="fin"
            value={filtro.fin}
            onChange={handleChange}
            className="p-2 border rounded"
          />
        </div>
      </div>

      <button
        onClick={exportPDF}
        className="w-full bg-green-600 text-white py-3 rounded-xl font-bold mb-2"
      >
        Exportar a PDF
      </button>

      {/* Registros filtrados */}
      {filtrados.length === 0 ? (
        <div className="text-center text-gray-500">No hay registros en este rango</div>
      ) : (
        filtrados.map((r) => (
          <div
            key={r.id}
            className="p-4 rounded-xl bg-gray-50 border border-gray-200"
          >
            <div className="flex justify-between mb-1">
              <span className="font-semibold">Fecha:</span>
              <span>{new Date(r.fecha).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Sistólica:</span>
              <span>{r.sistolica} mmHg</span>
            </div>
            <div className="flex justify-between">
              <span>Diastólica:</span>
              <span>{r.diastolica} mmHg</span>
            </div>
            <div className="flex justify-between">
              <span>Pulsaciones:</span>
              <span>{r.pulsaciones} bpm</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
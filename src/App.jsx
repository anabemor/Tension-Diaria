import Formulario from "./components/Formulario";
import Historial from "./components/Historial";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4">
      <Formulario />
      <Historial />
    </div>
  );
}

export default App;
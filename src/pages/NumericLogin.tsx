import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DNI_MAX_LENGTH, PIN_MAX_LENGTH } from "./config";

interface FormState {
  dni: string;
  pin: string;
}

export default function NumericLogin() {
  const [form, setForm] = useState<FormState>({ dni: "", pin: "" });
  const navigate = useNavigate(); // ✅ hook for navigation

  const handleButtonClick = (digit: string) => {
    setForm((prev) => {
      if (prev.pin.length >= PIN_MAX_LENGTH) return prev; // 🚫 max 6 digits
      return { ...prev, pin: prev.pin + digit };
    });
  };

  const handleBackspace = () => {
    setForm({ ...form, pin: "" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Signed up with DNI: ${form.dni} and PIN: ${form.pin}`);
    setForm({dni: "", pin: ""})
    
    // ✅ Redirect to dashboard or "/" after signup
    navigate("/dashboard");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow text-center">
      <h2 className="text-2xl font-bold mb-4 text-gray-900">Iniciar Sesión</h2>
      {/* Display User ID */}
      <div className="mb-4">
        <input
          value={form.dni}
          placeholder="Ingrese DNI"
          maxLength={DNI_MAX_LENGTH}
          className="w-full p-3 border border-gray-300 rounded text-center text-2xl tracking-widest text-gray-900"
          onChange={(e) => setForm({ ...form, dni: e.target.value })}
        />
      </div>

      {/* Display entered PIN */}
      <div className="mb-4">
        <input
          type="password"
          readOnly
          value={form.pin}
          placeholder="Ingrese Clave"
          className="w-full p-3 border border-gray-300 rounded text-center text-2xl tracking-widest text-gray-900"
        />
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => handleButtonClick(num.toString())}
            className="bg-gray-200 py-4 rounded text-xl font-bold hover:bg-gray-300"
          >
            {num}
          </button>
        ))}

        {/* Empty cell for layout */}
        <div></div>

        {/* Zero button */}
        <button
          type="button"
          onClick={() => handleButtonClick("0")}
          className="bg-gray-200 py-4 rounded text-xl font-bold hover:bg-gray-300"
        >
          0
        </button>

        {/* Backspace button */}
        <button
          type="button"
          onClick={handleBackspace}
          className="bg-red-200 py-4 rounded text-xl font-bold hover:bg-red-300"
        >
          ⌫
        </button>
      </div>

      {/* Submit */}
      <button
        type="submit"
        onClick={handleSubmit}
        className="w-full bg-blue-600 text-white py-3 rounded-xl text-lg font-bold hover:bg-blue-700"
      >
        Ingresar
      </button>
    </div>
  );
}

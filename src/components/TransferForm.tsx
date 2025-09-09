// src/components/TransferForm.tsx
import { useState } from "react";

interface TransferFormState {
  dni: string;
  amount: string;
}

export default function TransferForm() {
  const [form, setForm] = useState<TransferFormState>({
    dni: "",
    amount: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.dni.trim() || !form.amount.trim()) {
      alert("Please enter both DNI and Amount");
      return;
    }

    const amountValue = parseFloat(form.amount);
    if (isNaN(amountValue) || amountValue <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    alert(`Transferring ${amountValue} to DNI: ${form.dni}`);

    // reset form
    setForm({ dni: "", amount: "" });
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow text-center">
      <h2 className="text-2xl font-bold mb-4 text-gray-900">Transferir</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* DNI input */}
        <input
          type="text"
          placeholder="DNI destino"
          value={form.dni}
          onChange={(e) => setForm({ ...form, dni: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded text-lg text-center text-gray-900 placeholder-gray-400"
        />

        {/* Amount input */}
        <input
          type="number"
          placeholder="Monto"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded text-lg text-center text-gray-900 placeholder-gray-400"
        />

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-green-600 text-white py-3 rounded-xl text-lg font-bold hover:bg-green-700"
        >
          Enviar
        </button>
      </form>
    </div>
  );
}

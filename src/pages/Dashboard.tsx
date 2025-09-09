// src/pages/Dashboard.tsx
import { useState } from "react";
import WalletCard from "../components/WalletCard";
import TransferForm from "../components/TransferForm";

export default function Dashboard() {
  const [balance, setBalance] = useState<number>(500);

  const handleTransfer = (amount: number) => {
    if (amount <= 0 || amount > balance) {
      alert("Invalid transfer amount");
      return;
    }
    setBalance((prev) => prev - amount);
    alert(`Transferred $${amount}`);
  };

  return (
    <div className="max-w-xl mx-auto">
      <WalletCard balance={balance} />
      <TransferForm onTransfer={handleTransfer} />
    </div>
  );
}

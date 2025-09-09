// src/components/WalletCard.tsx
interface WalletCardProps {
  balance: number;
}

export default function WalletCard({ balance }: WalletCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow mb-6 text-center">
      <h3 className="text-xl font-bold mb-2 text-black">Saldo</h3>
      <p className="text-3xl text-green-600 font-mono">S/{balance}</p>
    </div>
  );
}

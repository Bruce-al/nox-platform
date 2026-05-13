export function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="glass rounded-2xl p-5 shadow-glow">
      <p className="text-sm text-white/55">{label}</p>
      <strong className="mt-2 block text-3xl">{value}</strong>
    </div>
  );
}


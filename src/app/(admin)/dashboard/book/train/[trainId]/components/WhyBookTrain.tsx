export default function WhyBookTrain({ reasons }: { reasons: string[] }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <h3 className="text-sm font-semibold mb-3">Why Book This Train?</h3>

      <ul className="space-y-2 text-sm">
        {reasons.map((r, i) => (
          <li key={i} className="flex items-center gap-2 text-slate-700">
            <span className="text-green-500">✔</span>
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}

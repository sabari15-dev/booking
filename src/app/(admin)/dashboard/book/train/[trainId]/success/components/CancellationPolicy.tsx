export default function CancellationPolicy({ rules }: { rules: string[] }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="font-semibold mb-3">Cancellation Policy</h3>
      <ul className="list-disc pl-5 text-sm space-y-1">
        {rules.map((r) => <li key={r}>{r}</li>)}
      </ul>
    </div>
  );
}

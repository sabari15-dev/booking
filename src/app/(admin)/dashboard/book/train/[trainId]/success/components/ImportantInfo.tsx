export default function ImportantInfo({ items }: { items: string[] }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="font-semibold mb-3">Important Information</h3>
      <ul className="list-disc pl-5 text-sm space-y-1">
        {items.map((i) => <li key={i}>{i}</li>)}
      </ul>
    </div>
  );
}

export default function ImportantInformation({
  items,
}: {
  items: string[];
}) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="mb-4 font-semibold">Important Information</h3>
      <ul className="space-y-2 text-sm text-gray-600">
        {items.map((item, index) => (
          <li key={index}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}

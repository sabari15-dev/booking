export default function ImportantInfo() {
  return (
    <div className="rounded-xl border bg-white p-6 space-y-3">
      <h3 className="text-sm font-semibold">
        Important Information
      </h3>

      <ul className="space-y-2 text-sm text-slate-600">
        <li>• Standard check-in time: 2:00 PM</li>
        <li>• Standard check-out time: 11:00 AM</li>
        <li>• Valid ID proof required at check-in</li>
        <li>• Security deposit may be required</li>
      </ul>
    </div>
  );
}

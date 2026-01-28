interface Passenger {
  name: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  idType: string;
  idNumber: string;
}

interface Props {
  passengers: Passenger[];
}

export default function PassengerDetails({ passengers }: Props) {
  const p = passengers[0]; // current UI supports 1 passenger

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      {/* HEADER */}
      <p className="mb-6 text-lg font-semibold text-[#0F172A]">
        Passenger Details
      </p>

      {/* GRID */}
      <div className="grid grid-cols-2 gap-x-12 gap-y-6 text-sm">
        <Item label="Name" value={p.name} />
        <Item label="Age & Gender" value={`${p.age} yrs, ${p.gender}`} />

        <Item label="Email" value={p.email} />
        <Item label="Phone" value={p.phone} />

        <Item label="ID Type" value={p.idType} />
        <Item label="ID Number" value={p.idNumber} />
      </div>
    </div>
  );
}

/* SMALL HELPER */
function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="mb-1 text-[#4A5565]">{label}</p>
      <p className="font-medium text-[#0F172A]">{value}</p>
    </div>
  );
}

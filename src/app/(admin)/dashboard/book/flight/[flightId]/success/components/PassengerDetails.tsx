type Passenger = {
  name: string;
  email: string;
  phone: string;
  idType: string;
  idNumber: string;
  ageGender: string;
};

type Props = {
  passenger: Passenger;
};

export default function PassengerDetails({ passenger }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      {/* ===== TITLE ===== */}
      <h3 className="text-lg font-semibold mb-6">
        Passenger Details
      </h3>

      {/* ===== GRID ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
        <Field
          label="Name"
          value={passenger.name}
          icon={<UserIcon />}
        />

        <Field
          label="Age & Gender"
          value={passenger.ageGender}
          icon={<UserIcon />}
        />

        <Field
          label="Email"
          value={passenger.email}
          icon={<EmailIcon />}
        />

        <Field
          label="Phone"
          value={passenger.phone}
          icon={<PhoneIcon />}
        />

        <Field
          label="ID Type"
          value={passenger.idType}
          icon={<IdIcon />}
        />

        <Field
          label="ID Number"
          value={passenger.idNumber}
          icon={<IdIcon />}
        />
      </div>
    </div>
  );
}

/* ================== FIELD ================== */

function Field({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-1 text-slate-400">
        {icon}
      </div>

      <div className="flex flex-col">
        <span className="text-sm text-slate-500">
          {label}
        </span>
        <span className="text-sm font-medium text-slate-900">
          {value}
        </span>
      </div>
    </div>
  );
}

/* ================== ICONS ================== */

function UserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M20 21C20 17.686 16.418 15 12 15C7.582 15 4 17.686 4 21"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle
        cx="12"
        cy="7"
        r="4"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 6H20V18H4V6Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M4 6L12 13L20 6"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M22 16.92V20C22 21.1 21.1 22 20 22C10.61 22 2 13.39 2 4C2 2.9 2.9 2 4 2H7.08"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M22 16.92C19.5 16.92 17.05 16.5 14.74 15.7"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function IdIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect
        x="3"
        y="4"
        width="18"
        height="16"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M7 9H17M7 13H13"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

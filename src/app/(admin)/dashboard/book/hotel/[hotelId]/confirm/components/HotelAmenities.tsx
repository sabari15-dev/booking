export default function HotelAmenities() {
    return (
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
        {/* HEADER */}
        <div className="flex items-center gap-3 pb-4 border-b border-[#E5E7EB]">
          <img
            src="/icons/wifi.svg"
            alt="Amenities"
            className="h-5 w-5"
          />
          <h3 className="text-base font-semibold text-[#101828]">
            Hotel Amenities
          </h3>
        </div>
  
        {/* AMENITIES GRID */}
        <div className="mt-5 grid grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-4 text-sm text-[#364153]">
          <Amenity icon="/icons/wifi-icon.svg" label="Free WiFi" />
          <Amenity icon="/icons/gym-icon.svg" label="Gym" />
          <Amenity icon="/icons/food-icon.svg" label="Restaurant" />
  
          <Amenity icon="/icons/cofee-icon.svg" label="Room Service" />
          <Amenity icon="/icons/shield-icon.svg" label="24/7 Security" />
          <Amenity icon="/icons/power-icon.svg" label="Power Backup" />
        </div>
      </div>
    );
  }
  
  /* INLINE AMENITY BLOCK (UI ONLY, NO IMPORTS) */
  function Amenity({
    icon,
    label,
  }: {
    icon: string;
    label: string;
  }) {
    return (
      <div className="flex items-center gap-3">
        <img src={icon} alt={label} className="h-5 w-5 shrink-0" />
        <span>{label}</span>
      </div>
    );
  }
  
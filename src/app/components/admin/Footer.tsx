export default function Footer() {
  return (
    <footer className="w-full border-t border-[#E4E7EC] bg-white mt-10">
      <div className="max-w-[1180px] mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

        {/* Left section: Logo + Copyright */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-[#EF7D05] to-[#16A9A7] flex items-center justify-center">
            <span className="text-white font-bold text-sm">OTS</span>
          </div>

          <p className="text-[#6A7282] text-sm">
            © 2025 OTS Self-Booking Tool. All rights reserved.
          </p>
        </div>

        {/* Right section: Links */}
        <div className="flex items-center gap-6 text-sm font-medium text-[#4A5565]">
          <button className="hover:text-[#EF7D05] transition">Privacy Policy</button>
          <button className="hover:text-[#EF7D05] transition">Help Center</button>
          <button className="hover:text-[#EF7D05] transition">Contact Support</button>
        </div>
      </div>
    </footer>
  );
}

export const walletBalance = 25000;
export const percentageChange = 15;
export const totalCredits = 31200;
export const totalDebits = 15350;

export const transactions = [
  {
    id: "TXN001",
    type: "credit",
    description: "Monthly wallet credit",
    date: "Nov 1, 2025",
    amount: "+₹15,000",
    balance: "₹25,000",
  },
  {
    id: "TXN002",
    type: "debit",
    description: "Flight booking - Mumbai to Delhi",
    date: "Nov 5, 2025",
    amount: "-₹8,500",
    balance: "₹16,500",
  },
  {
    id: "TXN003",
    type: "debit",
    description: "Hotel booking - Taj Palace",
    date: "Nov 10, 2025",
    amount: "-₹6,000",
    balance: "₹10,500",
  },
  {
    id: "TXN004",
    type: "credit",
    description: "Refund - Cancelled train ticket",
    date: "Nov 12, 2025",
    amount: "+₹1,200",
    balance: "₹11,700",
  },
  {
    id: "TXN005",
    type: "credit",
    description: "Monthly wallet credit",
    date: "Dec 1, 2025",
    amount: "+₹15,000",
    balance: "₹26,700",
  },
  {
    id: "TXN006",
    type: "debit",
    description: "Bus booking - Bangalore to Chennai",
    date: "Dec 3, 2025",
    amount: "-₹850",
    balance: "₹25,850",
  },
];

export const transactionTypes = [
  { label: "All Transactions", value: "all" },
  { label: "Credits Only", value: "credit" },
  { label: "Debits Only", value: "debit" },
];

export const dateRanges = [
  { label: "Last 30 Days", value: "30" },
  { label: "Last 60 Days", value: "60" },
  { label: "Last 90 Days", value: "90" },
  { label: "All Time", value: "all" },
];

export const categories = ["Flight", "Hotel", "Train", "Bus", "Credit", "Debit", "Refund"];

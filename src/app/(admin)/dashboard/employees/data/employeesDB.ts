// ===============================
// EMPLOYEE MODEL (Corrected)
// ===============================
export interface Employee {
  id: string;
  initials: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  joined: string;

  // Required for EmployeeDetailsHeader + Stats UI
  role: string;
  totalTrips: number;
  pendingTrips: number;
  totalSpent: string;
  status: string;
}

// ===============================
// EMPLOYEE DATABASE (Corrected)
// ===============================
export const employeesDB: Record<string, Employee> = {
  "EMP-1234": {
    id: "EMP-1234",
    initials: "SJ",
    name: "Sarah Johnson",
    email: "sarah.johnson@company.com",
    phone: "+91 98765 43210",
    department: "Engineering",
    position: "Senior Developer",
    joined: "Jan 15, 2023",

    role: "Senior Developer",
    totalTrips: 24,
    pendingTrips: 1,
    totalSpent: "₹2,45,000",
    status: "Active",
  },

  "EMP-5678": {
    id: "EMP-5678",
    initials: "MC",
    name: "Michael Chen",
    email: "michael.chen@company.com",
    phone: "+91 99123 45678",
    department: "Sales",
    position: "Sales Manager",
    joined: "Aug 10, 2022",

    role: "Sales Manager",
    totalTrips: 18,
    pendingTrips: 2,
    totalSpent: "₹1,89,000",
    status: "Active",
  },

  "EMP-9012": {
    id: "EMP-9012",
    initials: "PS",
    name: "Priya Sharma",
    email: "priya.sharma@company.com",
    phone: "+91 98111 22233",
    department: "Marketing",
    position: "Marketing Lead",
    joined: "May 10, 2021",

    role: "Marketing Lead",
    totalTrips: 15,
    pendingTrips: 0,
    totalSpent: "₹1,56,000",
    status: "Active",
  },

  "EMP-3456": {
    id: "EMP-3456",
    initials: "RV",
    name: "Rahul Verma",
    email: "rahul.verma@company.com",
    phone: "+91 97888 12321",
    department: "Operations",
    position: "Operations Manager",
    joined: "Jul 1, 2020",

    role: "Operations Manager",
    totalTrips: 12,
    pendingTrips: 1,
    totalSpent: "₹1,32,000",
    status: "Active",
  },

  "EMP-7890": {
    id: "EMP-7890",
    initials: "EW",
    name: "Emily White",
    email: "emily.white@company.com",
    phone: "+91 90000 55511",
    department: "HR",
    position: "HR Manager",
    joined: "Sep 18, 2023",

    role: "HR Manager",
    totalTrips: 8,
    pendingTrips: 0,
    totalSpent: "₹89,000",
    status: "Active",
  },
};

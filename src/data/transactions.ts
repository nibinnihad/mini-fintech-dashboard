import type { Transaction } from "../types/transaction";

export const transactions: Transaction[] = [
  {
    id: 1,
    amount: 50000,
    category: "Salary",
    type: "income",
    date: "2026-06-01",
    note: "Monthly Salary",
  },
  {
    id: 2,
    amount: 5000,
    category: "Food",
    type: "expense",
    date: "2026-06-02",
    note: "Restaurant",
  },
  {
    id: 3,
    amount: 4000,
    category: "Travel",
    type: "expense",
    date: "2026-06-03",
    note: "Bus and Taxi",
  },
  {
    id: 4,
    amount: 6000,
    category: "Shopping",
    type: "expense",
    date: "2026-06-04",
    note: "Clothes",
  },
];
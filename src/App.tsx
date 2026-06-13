import StatisticsCards from "./components/StatisticsCards";
import BarChartCard from "./components/BarChartCard";
import type { Transaction } from "./types/transaction";
import PieChartCard from "./components/PieChartCard";
import { useState, useEffect } from "react";
import TransactionTable from "./components/TransactionTable";
import SummaryCards from "./components/SummaryCards";
import Insights from "./components/Insights";
import { transactions as initialTransactions } from "./data/transactions";

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
  const saved = localStorage.getItem("transactions");

  return saved
    ? JSON.parse(saved)
    : initialTransactions;
});

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [newDate, setNewDate] = useState("");
const [newCategory, setNewCategory] = useState("");
const [newType, setNewType] =
  useState<"income" | "expense">("income");
const [newAmount, setNewAmount] = useState("");
const [newNote, setNewNote] = useState("");

const [editingId, setEditingId] = useState<number | null>(null);

useEffect(() => {
  localStorage.setItem(
    "transactions",
    JSON.stringify(transactions)
  );
}, [transactions]);

  const deleteTransaction = (id: number) => {
  setTransactions(
    transactions.filter((t) => t.id !== id)
  );
};

const editTransaction = (id: number) => {
  const transaction = transactions.find(
    (t) => t.id === id
  );

  if (!transaction) return;

  setNewDate(transaction.date);
  setNewCategory(transaction.category);
  setNewType(transaction.type);
  setNewAmount(transaction.amount.toString());
  setNewNote(transaction.note || "");

  setEditingId(id);
};

const exportCSV = () => {
  const headers = [
    "Date",
    "Category",
    "Type",
    "Amount",
    "Note",
  ];

  const rows = transactions.map((t) => [
    t.date,
    t.category,
    t.type,
    t.amount,
    t.note,
  ]);

  const csvContent = [
    headers,
    ...rows,
  ]
    .map((row) => row.join(","))
    .join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "transactions.csv";

  link.click();

  URL.revokeObjectURL(url);
};

const addTransaction = () => {
  if (
    !newDate ||
    !newCategory ||
    !newAmount
  )
    return;

  const transaction = {
    id: Date.now(),
    date: newDate,
    category: newCategory,
    type: newType,
    amount: Number(newAmount),
    note: newNote,
  };

  setTransactions([
    ...transactions,
    transaction,
  ]);

  setNewDate("");
  setNewCategory("");
  setNewType("income");
  setNewAmount("");
  setNewNote("");
};

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const netBalance = totalIncome - totalExpense;

const totalTransactions = transactions.length;

const expenses = transactions.filter(
  (t) => t.type === "expense"
);

const incomes = transactions.filter(
  (t) => t.type === "income"
);

const highestExpense =
  expenses.length > 0
    ? Math.max(...expenses.map((t) => t.amount))
    : 0;

const highestIncome =
  incomes.length > 0
    ? Math.max(...incomes.map((t) => t.amount))
    : 0;

const averageExpense =
  expenses.length > 0
    ? totalExpense / expenses.length
    : 0;

  const categoryTotals: Record<string, number> = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    }
  });

  const topCategory =
    Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0]?.[0] ||
    "None";

    const chartData = Object.entries(categoryTotals).map(
  ([name, value]) => ({
    name,
    value,
  })
);

    const filteredTransactions = transactions.filter((t) => {
  const matchesSearch =
  t.category.toLowerCase().includes(search.toLowerCase()) ||
  (t.note?.toLowerCase().includes(search.toLowerCase()) ?? false);

  const matchesFilter =
    filter === "all" ? true : t.type === filter;

  return matchesSearch && matchesFilter;
});

  return (
    <div className="min-h-screen bg-slate-950 p-8">
      <h1 className="text-5xl font-bold text-white mb-2">
        Mini FinTech Dashboard
      </h1>

      <p className="text-slate-400 mb-10">
        Track. Analyze. Grow.
      </p>

      <SummaryCards
        totalIncome={totalIncome}
        totalExpense={totalExpense}
        netBalance={netBalance}
        topCategory={topCategory}
      />

      <Insights
  totalIncome={totalIncome}
  totalExpense={totalExpense}
  netBalance={netBalance}
/>

<div className="mb-8">
  <StatisticsCards
    highestIncome={highestIncome}
    highestExpense={highestExpense}
    averageExpense={averageExpense}
    totalTransactions={totalTransactions}
  />
</div>

<div className="bg-slate-900 p-6 rounded-2xl mb-6">
  <h2 className="text-2xl font-bold text-white mb-4">
    Add Transaction
  </h2>

  <div className="grid grid-cols-5 gap-4">
    <input
      type="date"
      value={newDate}
      onChange={(e) => setNewDate(e.target.value)}
      className="bg-slate-800 text-white p-2 rounded"
    />

    <input
      type="text"
      placeholder="Category"
      value={newCategory}
      onChange={(e) => setNewCategory(e.target.value)}
      className="bg-slate-800 text-white p-2 rounded"
    />

    <select
      value={newType}
      onChange={(e) =>
        setNewType(e.target.value as "income" | "expense")
      }
      className="bg-slate-800 text-white p-2 rounded"
    >
      <option value="income">Income</option>
      <option value="expense">Expense</option>
    </select>

    <input
      type="number"
      placeholder="Amount"
      value={newAmount}
      onChange={(e) => setNewAmount(e.target.value)}
      className="bg-slate-800 text-white p-2 rounded"
    />

    <input
      type="text"
      placeholder="Note"
      value={newNote}
      onChange={(e) => setNewNote(e.target.value)}
      className="bg-slate-800 text-white p-2 rounded"
    />
  </div>

  <button
    onClick={addTransaction}
    className="mt-4 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
  >
    {editingId ? "Update Transaction" : "Add Transaction"}
  </button>
</div>

<div className="mb-6">
  <button
    onClick={exportCSV}
    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
  >
    Export CSV
  </button>
</div>

<div className="flex gap-4 mt-8 mb-6">
  <input
    type="text"
    placeholder="Search category or note..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="bg-slate-800 text-white px-4 py-2 rounded-lg w-80"
  />

  <select
    value={filter}
    onChange={(e) => setFilter(e.target.value)}
    className="bg-slate-800 text-white px-4 py-2 rounded-lg"
  >
    <option value="all">All</option>
    <option value="income">Income</option>
    <option value="expense">Expense</option>
  </select>
</div>

<TransactionTable
  transactions={filteredTransactions}
  onDelete={deleteTransaction}
  onEdit={editTransaction}
/>

<BarChartCard
  totalIncome={totalIncome}
  totalExpense={totalExpense}
/>

<PieChartCard data={chartData} />

<footer className="text-center text-slate-500 py-8">
  Built with React + TypeScript + Recharts
</footer>

    </div>
  );
}

export default App;
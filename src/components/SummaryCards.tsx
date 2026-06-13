type SummaryCardsProps = {
  totalIncome: number
  totalExpense: number
  netBalance: number
  topCategory: string
}

function SummaryCards({
  totalIncome,
  totalExpense,
  netBalance,
  topCategory,
}: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="bg-slate-900 p-6 rounded-2xl">
        <h3 className="text-slate-400">Total Income</h3>
        <p className="text-3xl font-bold text-green-400">
          ₹{totalIncome.toLocaleString()}
        </p>
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl">
        <h3 className="text-slate-400">Total Expense</h3>
        <p className="text-3xl font-bold text-red-400">
          ₹{totalExpense.toLocaleString()}
        </p>
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl">
        <h3 className="text-slate-400">Net Balance</h3>
        <p className="text-3xl font-bold text-blue-400">
          ₹{netBalance.toLocaleString()}
        </p>
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl">
        <h3 className="text-slate-400">Top Category</h3>
        <p className="text-3xl font-bold text-purple-400">
          {topCategory}
        </p>
      </div>
    </div>
  )
}

export default SummaryCards
type InsightsProps = {
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
};

function Insights({
  totalIncome,
  totalExpense,
  netBalance,
}: InsightsProps) {
  const savingsRate =
    totalIncome > 0
      ? ((netBalance / totalIncome) * 100).toFixed(1)
      : 0;

  return (
    <div className="bg-slate-900 rounded-2xl p-6 mt-8">
      <h2 className="text-2xl font-bold text-white mb-4">
        Financial Insights
      </h2>

      <div className="grid md:grid-cols-2 gap-4 mt-4 text-slate-300">
        <p>
          Savings Rate:
          <span className="text-green-400 font-semibold ml-2">
            {savingsRate}%
          </span>
        </p>

        <p>
          Total Transactions:
          <span className="text-blue-400 font-semibold ml-2">
            4
          </span>
        </p>
        
 <p>
  Total Expense:
  <span className="text-red-400 font-semibold ml-2">
    ₹{totalExpense.toLocaleString()}
  </span>
</p>

        <p>
          Financial Health:
          <span className="text-green-400 font-semibold ml-2">
            Good
          </span>
        </p>
      </div>
    </div>
  );
}

export default Insights;
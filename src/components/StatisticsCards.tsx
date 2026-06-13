type Props = {
  highestIncome: number;
  highestExpense: number;
  averageExpense: number;
  totalTransactions: number;
};

function StatisticsCards({
  highestIncome,
  highestExpense,
  averageExpense,
  totalTransactions,
}: Props) {
  return (
    <div className="grid md:grid-cols-4 gap-4 mt-8 mb-8">
      <div className="bg-slate-900 p-5 rounded-2xl">
        <h3 className="text-slate-400">Highest Income</h3>
        <p className="text-green-400 text-2xl font-bold">
          ₹{highestIncome.toLocaleString()}
        </p>
      </div>

      <div className="bg-slate-900 p-5 rounded-2xl">
        <h3 className="text-slate-400">Highest Expense</h3>
        <p className="text-red-400 text-2xl font-bold">
          ₹{highestExpense.toLocaleString()}
        </p>
      </div>

      <div className="bg-slate-900 p-5 rounded-2xl">
        <h3 className="text-slate-400">Average Expense</h3>
        <p className="text-blue-400 text-2xl font-bold">
          ₹{averageExpense.toLocaleString()}
        </p>
      </div>

      <div className="bg-slate-900 p-5 rounded-2xl">
        <h3 className="text-slate-400">Transactions</h3>
        <p className="text-yellow-400 text-2xl font-bold">
          {totalTransactions}
        </p>
      </div>
    </div>
  );
}

export default StatisticsCards;
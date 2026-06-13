import type { Transaction } from "../types/transaction";

type Props = {
  transactions: Transaction[];
  onDelete: (id: number) => void;
  onEdit: (id: number) => void;
};

function TransactionTable({
  transactions,
  onDelete,
  onEdit,
}: Props) {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 mt-8">
      <h2 className="text-2xl font-bold text-white mb-4">
        Recent Transactions
      </h2>

      <table className="w-full text-left">
        <thead>
          <tr className="text-slate-400 border-b border-slate-700">
            <th className="py-3">Date</th>
            <th>Category</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Note</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((transaction) => (
            <tr
              key={transaction.id}
              className="border-b border-slate-800 text-slate-200"
            >
             <td className="py-3 text-slate-200">
  {transaction.date}
</td>

<td className="text-slate-200">
  {transaction.category}
</td>

<td
  className={
    transaction.type === "income"
      ? "text-green-400"
      : "text-red-400"
  }
>
  {transaction.type}
</td>

<td className="text-slate-200">
  ₹{transaction.amount.toLocaleString()}
</td>

<td className="text-slate-200">
  {transaction.note}
</td>

<td className="space-x-2">
  <button
    onClick={() => onEdit(transaction.id)}
    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
  >
    Edit
  </button>

  <button
    onClick={() => onDelete(transaction.id)}
    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
  >
    Delete
  </button>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;
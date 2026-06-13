import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";

type Props = {
  totalIncome: number;
  totalExpense: number;
};

function BarChartCard({
  totalIncome,
  totalExpense,
}: Props) {
  const data = [
    {
      name: "Income",
      amount: totalIncome,
    },
    {
      name: "Expense",
      amount: totalExpense,
    },
  ];

  return (
    <div className="bg-slate-900 rounded-2xl p-6 mt-8">
      <h2 className="text-2xl font-bold text-white mb-4">
        Income vs Expense
      </h2>

      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
  <BarChart
  data={data}
  margin={{ top: 20, right: 20, left: 20, bottom: 20 }}
  barCategoryGap="40%"
>
    <CartesianGrid
      strokeDasharray="3 3"
      stroke="#334155"
    />

    <XAxis
      dataKey="name"
      stroke="#94a3b8"
    />

    <YAxis
      stroke="#94a3b8"
    />

    <Tooltip
  cursor={{ fill: "transparent" }}
  contentStyle={{
    backgroundColor: "#0f172a",
    border: "1px solid #334155",
    borderRadius: "10px",
  }}
  labelStyle={{ color: "#ffffff" }}
  itemStyle={{ color: "#22c55e" }}
/>

   <Bar
  dataKey="amount"
  radius={[10, 10, 0, 0]}
>
  {data.map((entry, index) => (
    <Cell
      key={`cell-${index}`}
      fill={
        entry.name === "Income"
          ? "#22c55e"
          : "#ef4444"
      }
    />
  ))}
</Bar>

  </BarChart>
</ResponsiveContainer>
      </div>
    </div>
  );
}

export default BarChartCard;
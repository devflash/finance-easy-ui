import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import {
  PieChart,
  Pie,
  Legend,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  expenseByMonths,
  expenseByCategory,
} from "../../mocks/jsons/expenseOverview.json";

export const ExpenseOverview = () => {
  return (
    <Box sx={{ marginTop: "2rem" }}>
      <Typography variant="h6" component="h2" sx={{ color: "#30465e", fontWeight: 650 }}>
        Expense overview
      </Typography>
      <Typography sx={{ color: "#718198", fontSize: "0.9rem", mb: 1.5 }}>
        See how your spending changes over time and by category.
      </Typography>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginTop: "1rem", alignItems: "center" }}>
        <ResponsiveContainer
          height={400}
          style={{
            borderRadius: "14px",
            border: "1px solid #e5edf5",
            background: "#fff",
            boxShadow: "0 8px 24px rgba(37, 71, 105, 0.045)",
            padding: "16px",
            flex: "2 1 420px",
          }}
        >
          <BarChart
            width={500}
            height={300}
            data={expenseByMonths}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid stroke="#edf2f7" vertical={false} />
            <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#8292a5", fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: "#8292a5", fontSize: 12 }} />
            <Tooltip />
            <Legend />
          <Bar dataKey="value" name="Expense" fill="#77b9ad" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>

        <ResponsiveContainer
          height={400}
          style={{
            borderRadius: "14px",
            border: "1px solid #e5edf5",
            background: "#fff",
            boxShadow: "0 8px 24px rgba(37, 71, 105, 0.045)",
            padding: "16px",
            flex: "1 1 280px",
          }}
        >
          <PieChart width={400} height={200}>
            <Legend
              align="right"
              verticalAlign="top"
              layout="vertical"
              height={36}
            />
            <Pie
              dataKey="value"
              isAnimationActive={false}
              data={expenseByCategory}
              cx="50%"
              cy="50%"
              outerRadius={80}
              fill="#77b9ad"
              label
            />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
};

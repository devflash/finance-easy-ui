import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import {
  PieChart,
  Pie,
  Cell,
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
  incomeByMonths,
  incomeByCategory,
} from "../../mocks/jsons/incomeOverview.json";

export const IncomeOverview = () => {
  return (
    <Box sx={{ mt: 3 }}>
      <Box sx={{ mb: 1.5 }}>
        <Typography
          variant="h6"
          component="h2"
          sx={{ color: "#30465e", fontWeight: 650 }}
        >
          Income overview
        </Typography>
        <Typography sx={{ color: "#718198", fontSize: "0.9rem" }}>
          A simple view of your earnings over time and by category.
        </Typography>
      </Box>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
        <Box className="income-card" sx={{ flex: "2 1 420px", minWidth: 0, p: { xs: 1.5, sm: 2 } }}>
          <Typography sx={{ px: 1, pt: 0.5, color: "#56718d", fontSize: "0.85rem", fontWeight: 600 }}>
            Monthly income
          </Typography>
          <ResponsiveContainer height={320}>
            <BarChart data={incomeByMonths} margin={{ top: 20, right: 12, left: -12, bottom: 4 }}>
              <CartesianGrid stroke="#edf2f7" vertical={false} />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#8292a5", fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "#8292a5", fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e5edf5", boxShadow: "0 6px 20px rgba(37,71,105,.08)" }} />
              <Legend wrapperStyle={{ color: "#718198", fontSize: 12 }} />
              <Bar dataKey="value" name="Income" fill="#6b9fce" radius={[6, 6, 0, 0]} maxBarSize={44} />
            </BarChart>
          </ResponsiveContainer>
        </Box>

        <Box className="income-card" sx={{ flex: "1 1 280px", minWidth: 0, p: { xs: 1.5, sm: 2 } }}>
          <Typography sx={{ px: 1, pt: 0.5, color: "#56718d", fontSize: "0.85rem", fontWeight: 600 }}>
            Income by category
          </Typography>
          <ResponsiveContainer height={320}>
            <PieChart>
              <Legend align="right" verticalAlign="middle" layout="vertical" />
              <Pie
                dataKey="value"
                isAnimationActive={false}
                data={incomeByCategory}
                cx="42%"
                cy="50%"
                outerRadius={88}
                innerRadius={52}
                paddingAngle={3}
                label={false}
              >
                {incomeByCategory.map((_, index) => {
                  const colors = ["#6b9fce", "#77b9ad", "#a9c5df", "#b3c9c3", "#d2dfeb"];
                  return <Cell key={`income-category-${index}`} fill={colors[index % colors.length]} />;
                })}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e5edf5" }} />
            </PieChart>
          </ResponsiveContainer>
        </Box>
      </Box>
    </Box>
  );
};

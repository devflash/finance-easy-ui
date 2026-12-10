import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import LinearProgress, {
  linearProgressClasses,
} from "@mui/material/LinearProgress";
import { PieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";

const data02 = [
  { name: "Need", value: 2400 },
  { name: "Want", value: 4567 },
  { name: "Saving", value: 1398 },
];

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 10,
  borderRadius: 5,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[200],
    ...theme.applyStyles("dark", {
      backgroundColor: theme.palette.grey[200],
    }),
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: "#77b9ad",
    ...theme.applyStyles("dark", {
      backgroundColor: "#77b9ad",
    }),
  },
}));

export const BudgetOverview = () => {
  return (
    <Box>
      <Typography component="h1" variant="h4" sx={{ mb: 0.5 }}>
        Budget
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>01-01-2025 / 31-01-2025</Typography>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        <Box sx={{ flex: "2 1 440px", minWidth: 0 }}>
          <Card />
          <Card />
          <Card />
        </Box>
        <Box sx={{ flex: "1 1 300px", minWidth: 0 }}>
            <Box sx={{ bgcolor: "#fff", padding: "1rem", border: "1px solid #e5edf5", borderRadius: "14px", boxShadow: "0 8px 24px rgba(37, 71, 105, 0.045)" }}>
            <Box sx={{ textAlign: "center", padding: "25px 0", bgcolor: "#e6f3ef", margin: "1rem 0" }}
            >
              <Typography color="#548f83" sx={{ fontWeight: 700 }}>$100</Typography>
              <Typography color="#548f83">Left to budget</Typography>
            </Box>
            <Typography sx={{ textAlign: "center" }}>Budget Summary</Typography>

            <ResponsiveContainer height={200}>
              <PieChart width={200} height={200}>
                <Pie
                  dataKey="value"
                  isAnimationActive={false}
                  data={data02}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  fill="#82ca9d"
                  label
                />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export const Card = () => {
  return (
    <Box sx={{ bgcolor: "#fff", border: "1px solid #e5edf5", boxShadow: "0 8px 24px rgba(37, 71, 105, 0.045)", padding: "1.25rem", borderRadius: "14px", marginBottom: "1rem" }}>
      <Typography component="p" sx={{ fontSize: "1.2rem" }}>
        Clothing
      </Typography>
      <Typography component="p" sx={{ fontSize: "0.8rem", color: "#818181" }}>
        $100 left to spent
      </Typography>
      <Box sx={{ marginTop: "1rem" }}>
        <BorderLinearProgress variant="determinate" value={20} />
        <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "0.5rem" }}>
          <Typography sx={{ fontSize: "0.8rem", color: "#818181" }}>
            $250 Spent
          </Typography>
          <Typography sx={{ fontSize: "0.8rem", color: "#818181" }}>
            $350 Total budget
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

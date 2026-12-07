import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import AddIcon from "@mui/icons-material/Add";
import { Budgets } from "../components/budget/budgets";
import { useNavigate } from "react-router-dom";

export const BudgetsPage = () => {
  const navigate = useNavigate();

  const handleCreateBudget = () => {
    navigate("/budget/create");
  };
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2, mb: 3 }}>
        <Box>
        <Typography variant="h4" component="h1">
          Budgets
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 0.5 }}>Plan your spending and keep goals on track.</Typography>
        </Box>
        <Box>
          <Button
            variant="contained"
            color="primary"
            onClick={handleCreateBudget}
          >
            <AddIcon sx={{ mr: "0.5rem" }} />
            Create budget
          </Button>
        </Box>
      </Box>
      <Budgets />
    </>
  );
};

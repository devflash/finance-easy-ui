import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import { Expenses } from "../components/expense/expenses";
import { useNavigate } from "react-router-dom";
import { useGlobalState } from "../hooks/useGlobalState";
import { ExpenseFilter } from "../components/expense/expenseFilter";
import { ExpenseOverview } from "../components/expense/expenseOverview";
import { DialogKeys } from "../utils/constants";
export const ExpensePage = () => {
  const navigate = useNavigate();
  const { setOpenDialogKey } = useGlobalState();
  const handleCreateExpense = () => {
    navigate("/expense/create");
  };
  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" component="h1">
            Expenses
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            Keep a clear view of your spending.
          </Typography>
        </Box>
        <Box>
          <IconButton
            aria-label="Filter expenses"
            onClick={() => setOpenDialogKey(DialogKeys.EXPENSE_FILTER)}
            sx={{ mr: 1, bgcolor: "primary.light", color: "primary.dark" }}
          >
            <TuneRoundedIcon />
          </IconButton>
          <Button
            variant="contained"
            color="primary"
            onClick={handleCreateExpense}
          >
            <AddIcon sx={{ mr: "0.5rem" }} />
            Add expense
          </Button>
        </Box>
      </Box>
      <ExpenseFilter />

      <Expenses />
      <ExpenseOverview />
    </>
  );
};

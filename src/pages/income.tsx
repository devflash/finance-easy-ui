import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import { Incomes } from "../components/income/incomes";
import { useNavigate } from "react-router-dom";
import { useGlobalState } from "../hooks/useGlobalState";
import { IncomeFilter } from "../components/income/incomeFilter";
import { IncomeOverview } from "../components/income/incomeOverview";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import { DialogKeys } from "../utils/constants";

export const IncomePage = () => {
  const navigate = useNavigate();
  const { setOpenDialogKey } = useGlobalState();
  const handleCreateIncome = () => {
    navigate("/income/create");
  };

  return (
    <Box
      sx={{
        minHeight: "100%",
        mx: { xs: -2, md: -3 },
        mt: { xs: -2, md: -3 },
        p: { xs: 2, md: 3 },
        borderRadius: { xs: 0, md: 3 },
        bgcolor: "#f3f7fb",
        color: "#24364b",
        "& .income-card": {
          bgcolor: "#fff",
          border: "1px solid #e5edf5",
          borderRadius: 3,
          boxShadow: "0 8px 24px rgba(37, 71, 105, 0.045)",
        },
      }}
    >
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
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontWeight: 700,
              letterSpacing: "-0.035em",
              color: "#24364b",
            }}
          >
            Income
          </Typography>
          <Typography sx={{ mt: 0.5, color: "#718198" }}>
            Keep track of what you earn and where it comes from.
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton
            aria-label="Filter incomes"
            onClick={() => setOpenDialogKey(DialogKeys.INCOME_FILTER)}
            sx={{
              bgcolor: "#e8f1fa",
              color: "#527da7",
              borderRadius: 2,
              "&:hover": { bgcolor: "#dceaf7" },
            }}
          >
            <TuneRoundedIcon />
          </IconButton>
          <Button
            variant="contained"
            onClick={handleCreateIncome}
            startIcon={<AddIcon />}
            sx={{
              px: 2,
              py: 1.15,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 600,
              bgcolor: "#5c91c4",
              boxShadow: "none",
              "&:hover": { bgcolor: "#477eaf", boxShadow: "none" },
            }}
          >
            Add income
          </Button>
        </Box>
      </Box>

      <IncomeFilter />

      <Incomes />
      <IncomeOverview />
    </Box>
  );
};

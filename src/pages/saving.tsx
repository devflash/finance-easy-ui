import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import { Savings } from "../components/saving/savings";
import { useNavigate } from "react-router-dom";
import { useGlobalState } from "../hooks/useGlobalState";
import { SavingFilter } from "../components/saving/savingFilter";
import { DialogKeys } from "../utils/constants";

export const SavingPage = () => {
  const navigate = useNavigate();
  const { setOpenDialogKey } = useGlobalState();
  const handleCreateIncome = () => {
    navigate("/saving/create");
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
            Savings
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            Track the progress of your investments.
          </Typography>
        </Box>
        <Box>
          <IconButton
            aria-label="Filter savings"
            onClick={() => setOpenDialogKey(DialogKeys.SAVINGS_FILTER)}
            sx={{ mr: 1, bgcolor: "primary.light", color: "primary.dark" }}
          >
            <TuneRoundedIcon />
          </IconButton>
          <Button
            variant="contained"
            color="primary"
            onClick={handleCreateIncome}
          >
            <AddIcon sx={{ mr: "0.5rem" }} />
            Add saving
          </Button>
        </Box>
      </Box>
      <SavingFilter />
      <Savings />
    </>
  );
};

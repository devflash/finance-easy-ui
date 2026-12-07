import { Box } from "@mui/material";
import { PersonalInfo } from "./PersonalInfo";
import { BankAccounts } from "./BankAccounts";
import { CreditCards } from "./cards";
export const Profile = () => {
  return (
    <Box sx={{ maxWidth: 980, "& > *": { bgcolor: "#fff", border: "1px solid #e5edf5", borderRadius: 3, boxShadow: "0 8px 24px rgba(37, 71, 105, 0.045)", p: { xs: 2, sm: 3 }, mb: 2.5 } }}>
      <PersonalInfo />
      <BankAccounts />
      <CreditCards />
    </Box>
  );
};

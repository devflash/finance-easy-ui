import { Link, useLocation } from "react-router-dom";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemIcon from "@mui/material/ListItemIcon";
import MoveToInboxRoundedIcon from "@mui/icons-material/MoveToInboxRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import SavingsRoundedIcon from "@mui/icons-material/SavingsRounded";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import SpaceDashboardRoundedIcon from "@mui/icons-material/SpaceDashboardRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";

const links = [
  { key: "dashboard", name: "Dashboard", path: "/dashboard", icon: <SpaceDashboardRoundedIcon /> },
  { key: "incomes", name: "Income", path: "/incomes", icon: <MoveToInboxRoundedIcon /> },
  { key: "expenses", name: "Expenses", path: "/expenses", icon: <ReceiptLongRoundedIcon /> },
  { key: "savings", name: "Savings", path: "/savings", icon: <SavingsRoundedIcon /> },
  { key: "budgets", name: "Budgets", path: "/budgets", icon: <AccountBalanceWalletRoundedIcon /> },
  { key: "reports", name: "Reports", path: "/report", icon: <AssessmentRoundedIcon /> },
  { key: "profile", name: "Profile", path: "/profile", icon: <PersonRoundedIcon /> },
];

export const Navigation = () => {
  const { pathname } = useLocation();
  return (
    <Box
      component="aside"
      sx={{
        zIndex: 1,
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        width: { xs: 64, sm: 224, md: 250 },
        minHeight: "100vh",
        px: { xs: 0.75, sm: 1.5 },
        py: 2.5,
        bgcolor: "#fff",
        borderRight: "1px solid #e5edf5",
      }}
    >
      <Box sx={{ px: { xs: 0, sm: 1.25 }, mb: 3.5, textAlign: { xs: "center", sm: "left" } }}>
        <Typography sx={{ fontSize: { xs: 22, sm: 19 }, fontWeight: 800, letterSpacing: "-0.06em", color: "#477eaf" }}>
          {"F"}
          <Box component="span" sx={{ display: { xs: "none", sm: "inline" }, color: "#24364b", letterSpacing: "-0.04em" }}>inance Easy</Box>
        </Typography>
        <Typography sx={{ display: { xs: "none", sm: "block" }, mt: 0.25, color: "#91a0b1", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Personal finance
        </Typography>
      </Box>
      <Typography sx={{ display: { xs: "none", sm: "block" }, px: 1.5, mb: 1, color: "#9aa8b7", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}>
        Workspace
      </Typography>
      <Box component="nav" aria-label="Main navigation">
        <List disablePadding sx={{ display: "grid", gap: 0.5 }}>
          {links.map((link) => {
            const isSelected = pathname === link.path || pathname.startsWith(`${link.path}/`);
            return (
              <Box
                component={Link}
                key={link.key}
                to={link.path}
                aria-current={isSelected ? "page" : undefined}
                title={link.name}
                sx={{
                  display: "block",
                  color: isSelected ? "#477eaf" : "#718198",
                  bgcolor: isSelected ? "#eaf3fb" : "transparent",
                  borderRadius: 2,
                  transition: "background-color 160ms ease, color 160ms ease",
                  "&:hover": { bgcolor: isSelected ? "#eaf3fb" : "#f5f8fb", color: "#477eaf" },
                  "& .MuiListItemIcon-root": { color: "inherit" },
                }}
              >
                <ListItem sx={{ minHeight: 46, justifyContent: { xs: "center", sm: "initial" }, px: { xs: 0, sm: 1.5 } }}>
                  <ListItemIcon sx={{ minWidth: { xs: 0, sm: 38 }, justifyContent: "center" }}>{link.icon}</ListItemIcon>
                  <ListItemText primary={link.name} sx={{ display: { xs: "none", sm: "block" }, "& .MuiTypography-root": { fontSize: "0.9rem", fontWeight: isSelected ? 650 : 500 } }} />
                </ListItem>
              </Box>
            );
          })}
        </List>
      </Box>
      <Box sx={{ mt: "auto", display: { xs: "none", sm: "block" }, p: 1.5, borderRadius: 2.5, bgcolor: "#f3f7fb" }}>
        <Typography sx={{ color: "#56718d", fontSize: "0.78rem", fontWeight: 650 }}>A clearer view of your money</Typography>
        <Typography sx={{ mt: 0.5, color: "#91a0b1", fontSize: "0.72rem", lineHeight: 1.5 }}>Keep your finances organized, one step at a time.</Typography>
      </Box>
    </Box>
  );
};

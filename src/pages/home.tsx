import { Outlet } from "react-router-dom";
import { Navigation } from "../components/navigation";
import Box from "@mui/material/Box";

export const Home = () => {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        height: "100dvh",
        overflow: "hidden",
        bgcolor: "background.default",
      }}
    >
      <Navigation />
      <Box
        component="main"
        sx={{
          overflowY: "auto",
          overflowX: "hidden",
          p: { xs: 2, sm: 2.5, md: 3 },
          flex: 1,
          minWidth: 0,
          color: "text.primary",
          "& > *": { maxWidth: 1480, mx: "auto" },
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

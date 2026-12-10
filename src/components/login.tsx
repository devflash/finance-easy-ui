import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";
import { Input } from "../components/common/input";

export const Login = () => (
  <Box
    sx={{
      minHeight: "100vh",
      p: { xs: 2, sm: 4 },
      background: "radial-gradient(circle at 85% 15%, #e1eef9 0, transparent 30%), #f3f7fb",
    }}
  >
    <Typography component="h1" sx={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.04em", color: "#477eaf" }}>
      Finance Easy
    </Typography>

    <Paper
      sx={{
        width: "100%",
        maxWidth: "420px",
        padding: { xs: "2rem 1.25rem", sm: "2.5rem" },
        margin: { xs: "3rem auto 0", sm: "5rem auto 0" },
        justifySelf: "center",
      }}
    >
      <Typography component="h2" sx={{ textAlign: "center", fontSize: "1.5rem", fontWeight: 650 }}>
        Log in to your account
      </Typography>
      <Typography component="p" sx={{ textAlign: "center" }}>
        Don't have an account?{" "}
        <Link to="/signup" style={{ color: "#477eaf", display: "inline", fontWeight: 600 }}>
          Sign up
        </Link>
      </Typography>
      <Box>
        <Input label="Email address" />
        <Input label="Password" />
        <Button variant="contained" fullWidth sx={{ mt: "20px" }}>
          Login
        </Button>
      </Box>
    </Paper>
  </Box>
);

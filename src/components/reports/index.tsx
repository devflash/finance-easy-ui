import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";

export const Reports = () => (
  <Box>
    <Typography variant="h4" component="h1" sx={{ mb: 0.5 }}>
      Reports
    </Typography>
    <Typography color="text.secondary" sx={{ mb: 3 }}>
      A summary of your financial activity.
    </Typography>
    <Box
      sx={{
        minHeight: 280,
        display: "grid",
        placeItems: "center",
        p: 3,
        textAlign: "center",
        bgcolor: "#fff",
        border: "1px solid #e5edf5",
        borderRadius: 3,
        boxShadow: "0 8px 24px rgba(37, 71, 105, 0.045)",
      }}
    >
      <Box>
        <Box sx={{ width: 52, height: 52, display: "grid", placeItems: "center", mx: "auto", mb: 1.5, borderRadius: 2, bgcolor: "primary.light", color: "primary.dark" }}>
          <AssessmentRoundedIcon />
        </Box>
        <Typography variant="h6">Your reports will appear here</Typography>
        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
          Add income and expenses to start seeing your financial trends.
        </Typography>
      </Box>
    </Box>
  </Box>
);

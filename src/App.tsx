import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

type AppProps = {
  children: React.ReactNode;
};

const theme = createTheme({
  palette: {
    primary: { main: "#5c91c4", light: "#e8f1fa", dark: "#3e719f", contrastText: "#ffffff" },
    secondary: { main: "#77b9ad", light: "#e6f3ef", dark: "#548f83", contrastText: "#173d38" },
    background: { default: "#f3f7fb", paper: "#ffffff" },
    text: { primary: "#24364b", secondary: "#718198" },
    divider: "#e5edf5",
    success: { main: "#5b9c84" },
    warning: { main: "#c9954c" },
    error: { main: "#c66f70" },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    h1: { fontWeight: 700, letterSpacing: "-0.04em" },
    h2: { fontWeight: 700, letterSpacing: "-0.035em" },
    h3: { fontWeight: 700, letterSpacing: "-0.03em" },
    h4: { fontWeight: 700, letterSpacing: "-0.03em" },
    h5: { fontWeight: 650, letterSpacing: "-0.02em" },
    h6: { fontWeight: 650, letterSpacing: "-0.015em" },
    button: { fontWeight: 600, textTransform: "none" },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { minHeight: "100%", backgroundColor: "#f3f7fb" },
        body: { margin: 0, minHeight: "100vh", backgroundColor: "#f3f7fb" },
        "*, *::before, *::after": { boxSizing: "border-box" },
        a: { textDecoration: "none", color: "inherit" },
        "::selection": { backgroundColor: "#d8e9f8" },
        ".finance-form": {
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          alignItems: "start",
          gap: "20px 28px",
          maxWidth: "900px",
          margin: "24px auto 0",
        },
        ".finance-form > .MuiFormControl-root": {
          minWidth: 0,
          margin: 0,
        },
        ".finance-form > div:last-child": { gridColumn: "1 / -1" },
        "@media (max-width: 720px)": {
          ".finance-form": {
            gridTemplateColumns: "minmax(0, 1fr)",
            gap: "14px",
            marginTop: "20px",
          },
          ".finance-form > div:last-child": { gridColumn: "auto" },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none", border: "1px solid #e5edf5", boxShadow: "0 8px 24px rgba(37, 71, 105, 0.045)" },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 18, minHeight: 42 },
        contained: { boxShadow: "none", "&:hover": { boxShadow: "none" } },
      },
    },
    MuiIconButton: {
      styleOverrides: { root: { borderRadius: 10 } },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 10, backgroundColor: "#fff", "& fieldset": { borderColor: "#dce6f0" }, "&:hover fieldset": { borderColor: "#a9c5df" } },
      },
    },
    MuiTableContainer: {
      styleOverrides: { root: { borderRadius: 14, overflowX: "auto" } },
    },
    MuiTableHead: {
      styleOverrides: { root: { backgroundColor: "#e8f1fa" } },
    },
    MuiTableCell: {
      styleOverrides: {
        head: { color: "#56718d", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.045em", textTransform: "uppercase", borderBottom: "1px solid #dce8f3" },
        body: { color: "#41566d", borderBottom: "1px solid #edf2f7" },
      },
    },
    MuiTableRow: {
      styleOverrides: { root: { "&:hover": { backgroundColor: "#f8fbfe" } } },
    },
    MuiAccordion: {
      styleOverrides: { root: { border: "1px solid #e5edf5", borderRadius: "12px !important", boxShadow: "0 5px 16px rgba(37, 71, 105, 0.04)", "&::before": { display: "none" } } },
    },
    MuiDialog: {
      styleOverrides: { paper: { borderRadius: 18, border: "1px solid #e5edf5", boxShadow: "0 18px 60px rgba(37, 71, 105, 0.16)" } },
    },
    MuiPaginationItem: {
      styleOverrides: { root: { borderRadius: 9 } },
    },
  },
});

function App({ children }: AppProps) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}

export default App;

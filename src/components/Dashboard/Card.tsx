import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";

type ICardProps = { title: string; amount: number };

const CustomCard = styled(Box)(({ theme }) => ({
  flex: "1 1 auto",
  backgroundColor: "#fff",
  border: "1px solid #e5edf5",
  boxShadow: "0 8px 24px rgba(37, 71, 105, 0.045)",
  padding: "1.25rem",
  borderRadius: "14px",
  [theme.breakpoints.down(990)]: {
    flex: "1 1 48%",
  },
  [theme.breakpoints.down("sm")]: {
    flex: "1 1 100%",
  },
}));

export const Card = ({ title, amount }: ICardProps) => {
  return (
    <CustomCard>
      <Typography component="header" variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
        {title}
      </Typography>
      <Typography component="p" color="text.primary" sx={{ mt: 1, fontSize: 26, fontWeight: 700 }}>
        ${amount}
      </Typography>
    </CustomCard>
  );
};

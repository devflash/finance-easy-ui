import { Table, Column } from "../common/table/Table";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Pagination from "@mui/material/Pagination";
import { IIncome } from "../../utils/types";
import { useSearchIncomes } from "../../hooks/income/useSearchIncomes";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Filters } from "../Filters";
import { PAGE_LIMIT } from "../../utils/util";
import { TableActions } from "../common/table/TableActions";

const IncomeActions = ({ incomeId }: { incomeId: string }) => {
  const navigate = useNavigate();
  return (
    <TableActions
      onEdit={() => navigate(`/income/update/${incomeId}`)}
      onDelete={() => {}}
    />
  );
};
const columns: Column<IIncome>[] = [
  {
    id: "source",
    label: "Source",
    render: (income) => <span>{income.source}</span>,
  },
  {
    id: "category",
    label: "Category",
    render: (income) => <span>{income.category}</span>,
  },
  {
    id: "date",
    label: "Date",
    render: (income) => <span>{new Date(income.date).toDateString()}</span>,
  },
  {
    id: "amount",
    label: "Amount",
    render: (income) => <span>{income.amount}</span>,
  },
  {
    id: "depositType",
    label: "Deposit Type",
    render: (income) => <span>{income.depositType}</span>,
  },
  {
    id: "actions",
    label: "Actions",
    render: (income) => <IncomeActions incomeId={income._id} />,
  },
];

export const Incomes = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const { data } = useSearchIncomes(searchParams);

  if (!data?.incomes.length) {
    return (
      <Box className="income-card" sx={{ p: 3, color: "#718198" }}>
        <Typography variant="h6" sx={{ color: "#30465e", fontWeight: 600 }}>
          Your income entries
        </Typography>
        <Typography sx={{ mt: 1 }}>No incomes to show yet.</Typography>
      </Box>
    );
  }

  const totalPages = data.count / PAGE_LIMIT;
  const currentPage = searchParams.has("page")
    ? Number(searchParams.get("page"))
    : 1;

  const handlePagination = (_: unknown, page: number) => {
    searchParams.set("page", page.toString());
    setSearchParams(searchParams);
  };

  return (
    <Box
      sx={{
        width: "100%",
        mb: 3,
        "& .MuiTableContainer-root": {
          border: "1px solid #e5edf5",
          borderRadius: 3,
          boxShadow: "0 8px 24px rgba(37, 71, 105, 0.045)",
          overflowX: "auto",
        },
        "& .MuiTableHead-root": { backgroundColor: "#e8f1fa" },
        "& .MuiTableHead-root .MuiTableCell-root": {
          color: "#56718d",
          fontWeight: 700,
          fontSize: "0.75rem",
          letterSpacing: "0.045em",
          textTransform: "uppercase",
          borderBottom: "1px solid #dce8f3",
        },
        "& .MuiTableBody-root .MuiTableCell-root": {
          color: "#41566d",
          borderBottom: "1px solid #edf2f7",
          py: 1.8,
        },
        "& .MuiTableBody-root .MuiTableRow-root:hover": {
          backgroundColor: "#f8fbfe",
        },
      }}
    >
      <Filters />
      <Typography variant="h6" component="h2" sx={{ mb: 1.5, color: "#30465e", fontWeight: 650 }}>
        Income entries
      </Typography>
      <Table data={data.incomes} columns={columns} />
      {totalPages > 1 && (
        <Pagination
          sx={{ mt: "1rem" }}
          count={totalPages}
          page={currentPage}
          color="primary"
          onChange={handlePagination}
        />
      )}
    </Box>
  );
};

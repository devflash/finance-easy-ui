import { createBrowserRouter } from "react-router-dom";
import { Home } from "../pages/home.tsx";
import { IncomePage } from "../pages/income.tsx";
import { ExpensePage } from "../pages/expense.tsx";
import { CreatePage } from "../pages/create.tsx";
import { BudgetsPage } from "../pages/budgetsPage";
import { LoginPage } from "../pages/loginPage.tsx";
import { SignupPage } from "../pages/signupPage.tsx";
import { DashboardPage } from "../pages/dashboadPage.tsx";
import { SavingPage } from "../pages/saving.tsx";
import { ProfilePage } from "../pages/Profile.tsx";
import { CreateBudget } from "../components/budget/createBudget.tsx";
import { BudgetOverviewPage } from "../pages/budgetOverviewPage.tsx";
import { ReportsPage } from "../pages/reportsPage.tsx";
export const router: ReturnType<typeof createBrowserRouter> = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignupPage />,
  },
  {
    path: "/",
    element: <Home />,
    children: [
      {
        path: "incomes",
        element: <IncomePage />,
      },
      {
        path: "expenses",
        element: <ExpensePage />,
      },
      {
        path: "budgets",
        element: <BudgetsPage />,
      },
      {
        path: "savings",
        element: <SavingPage />,
      },
      {
        path: "/income/create",
        element: <CreatePage type="income" action="CREATE" />,
      },
      {
        path: "/budget/create",
        element: <CreateBudget />,
      },
      {
        path: "/income/update/:incomeId",
        element: <CreatePage type="income" action="UPDATE" />,
      },
      {
        path: "/expense/create",
        element: <CreatePage type="expense" action="CREATE" />,
      },
      {
        path: "/expense/update/:expenseId",
        element: <CreatePage type="expense" action="UPDATE" />,
      },
      {
        path: "/saving/create",
        element: <CreatePage type="saving" action="CREATE" />,
      },
      {
        path: "/saving/update/:savingId",
        element: <CreatePage type="saving" action="UPDATE" />,
      },
      {
        path: "/dashboard",
        element: <DashboardPage />,
      },
      {
        path: "/profile",
        element: <ProfilePage />,
      },
      {
        path: "/budget/:budgetId",
        element: <BudgetOverviewPage />,
      },
      {
        path: "/report/",
        element: <ReportsPage />,
      },
    ],
  },
]);

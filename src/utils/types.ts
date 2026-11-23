export type IIncome = {
    _id: string
    source: string
    amount: number
    userId: string
    date: Date
    depositType: string
    description:  string
    category:  string
    createdAt: Date
    updateAt: Date
    type: 'Income'
}

export type IExpense = {
  _id: string
  category: string,
  moneyPaidTo: string,
  paymentMethod: string,
  paymentMethodId: string
  amount: number,
  date: Date,
  description: string,
  userId: string,
  createdAt: Date;
  updateAt: Date;
  type: 'Expense'
}

export type IncomeData = Omit<
  IIncome,
  "_id" | "userId" | "createdAt" | "updateAt" | "type"
>;

export type IncomeFormState = Omit<IncomeData, "amount" | "date"> & {
  amount: string;
  date: string;
};

export type ExpenseData = Omit<
  IExpense,
  "_id" | "userId" | "createdAt" | "updateAt" | "type"
>;

export type ExpenseFormState = Omit<ExpenseData, "amount" | "date"> & {
  amount: string;
  date: string;
};

export type IBudget = {
  _id: string
    userId: string
    startDate: Date;
    endDate: Date;
    totalBudget: number,
    totalActual: number
    budget: BudgetItem[]
    createdAt: Date
    updateAt: Date
}

export type BudgetItem = {
    category: string,
    actualAmount: number,
    budgetAmount: number,
    type: 'NEED' | 'WANT' | 'SAVING'
}

export type BudgetData = Omit<
  IBudget,
  "_id" | "userId" | "createdAt" | "updateAt" | "totalBudget" | "totalActual" | "budget"
> & {
  budget: BudgetAllocation[];
};

export type BudgetAllocation = {
  category: string;
  budget: number;
  type: "NEED" | "WANT" | "SAVING";
};

export type BudgetFormState = Omit<BudgetData, "startDate" | "endDate"> & {
  startDate: string;
  endDate: string;
};

export type UserSignup = {
  firstName: string,
  lastName: string,
  email: string,
  password: string
}

export type SearchIncomes = {
  incomes: IIncome[],
  count: number
}

export type SearchExpenses = {
  expenses: IExpense[],
  count: number
}

export type SearchBudgets = {
  budgets: IBudget[],
  count: number
}

export interface ISaving{
    _id: string
    category: string,
    amount: number,
    userId: string,
    date: Date,
    description:  string,
    createdAt: Date;
    updateAt: Date;
    type: "Saving"
}

export type SavingData = Record<
  keyof Omit<ISaving, "_id" | "userId" | "createdAt" | "updateAt" | "type">,
  string
>;

export type SearchSavings = {
  savings: ISaving[],
  count: number
}

export type ICard = {
  _id: string
  userId: string
  cardNumber: string;
  expirationDate: string;
  name: string;
  type: string;
  createdAt: Date
  updateAt: Date
};

export type ICardData = Record<
  keyof Omit<ICard, "_id" | "userId" | "createdAt" | "updateAt">,
  string
>;

export type IBankAccounts = {
  _id: string
  userId: string
  bankName: string;
  accountNumber: string;
  branch: string;
  type: string;
  createdAt: Date
  updateAt: Date
};

export type IBankAccountsData = Record<
  keyof Omit<IBankAccounts, "_id" | "userId" | "createdAt" | "updateAt">,
  string
>;

export type IPaymentMethods = IBankAccounts & {methodType: "bank"} | ICard & {methodType: "card"}

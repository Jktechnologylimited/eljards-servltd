import { Plus, Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BANK_ACCOUNTS } from "@/lib/data/finance-demo";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

export default function BankAccountsPage() {
  const totalBalance = BANK_ACCOUNTS.reduce((sum, a) => sum + a.balance, 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Bank Accounts</h1>
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
          <Plus className="w-4 h-4 mr-1" /> Add Bank Account
        </Button>
      </div>
      <p className="text-gray-500 mb-6">Manage your bank accounts. Total balance: {formatNaira(totalBalance)}</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {BANK_ACCOUNTS.map((acc) => (
          <div key={acc.key} className="bg-white border border-gray-200 rounded-xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-brand-primary-light flex items-center justify-center">
                <Landmark className="w-4 h-4 text-brand-primary-dark" />
              </div>
              <div>
                <p className="text-sm font-bold text-brand-dark">{acc.bankName} — {acc.accountType}</p>
                <p className="text-xs text-gray-400">{acc.accountNumber}</p>
              </div>
            </div>
            <p className="text-xl font-bold text-brand-dark">{formatNaira(acc.balance)}</p>
            <p className="text-xs text-gray-400">Available Balance</p>
          </div>
        ))}
      </div>
    </div>
  );
}

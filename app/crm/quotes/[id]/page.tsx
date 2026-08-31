import Link from "next/link";
import { notFound } from "next/navigation";
import { Download, Copy, ArrowRightCircle, Mail, Phone, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { QUOTES, getQuote } from "@/lib/data/projects-demo";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

function statusVariant(status: string) {
  if (status === "Approved") return "success" as const;
  if (status === "Sent" || status === "Viewed") return "default" as const;
  if (status === "Expired") return "destructive" as const;
  return "neutral" as const;
}

export function generateStaticParams() {
  return QUOTES.map((q) => ({ id: q.id }));
}

export default async function QuoteDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const quote = getQuote(id);
  if (!quote) notFound();

  const subtotal = quote.items.reduce((sum, item) => sum + item.qty * item.unitPrice, 0);
  const vat = Math.round(subtotal * 0.075);
  const total = subtotal + vat;

  return (
    <div>
      <nav className="text-xs text-gray-500 mb-4">
        <Link href="/crm/quotes" className="hover:text-brand-primary">Quotes</Link> / {quote.id}
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-brand-dark">Quote {quote.id}</h1>
          <Badge variant={statusVariant(quote.status)}>{quote.status}</Badge>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-gray-300 text-brand-dark text-sm rounded-md">
            <Download className="w-4 h-4 mr-1" /> Download PDF
          </Button>
          <Button variant="outline" className="border-gray-300 text-brand-dark text-sm rounded-md">
            <Copy className="w-4 h-4 mr-1" /> Duplicate
          </Button>
          <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
            <ArrowRightCircle className="w-4 h-4 mr-1" /> Convert to Project
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-400 mb-3">CUSTOMER</p>
          <p className="text-sm font-bold text-brand-dark mb-2">{quote.customer}</p>
          <ul className="space-y-1.5 text-xs text-gray-600">
            <li className="flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> {quote.customerEmail}</li>
            <li className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> {quote.customerPhone}</li>
            <li className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> {quote.customerLocation}</li>
          </ul>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-400 mb-3">QUOTE DETAILS</p>
          <ul className="space-y-1.5 text-xs">
            <li className="flex justify-between"><span className="text-gray-500">Project / System</span><span className="text-brand-dark font-medium">{quote.project}</span></li>
            <li className="flex justify-between"><span className="text-gray-500">Quote Date</span><span className="text-brand-dark font-medium">{quote.created}</span></li>
            <li className="flex justify-between"><span className="text-gray-500">Valid Until</span><span className="text-brand-dark font-medium">{quote.validUntil}</span></li>
            <li className="flex justify-between"><span className="text-gray-500">Sales Rep</span><span className="text-brand-dark font-medium">{quote.salesRep}</span></li>
            <li className="flex justify-between"><span className="text-gray-500">Payment Terms</span><span className="text-brand-dark font-medium">{quote.paymentTerms}</span></li>
            <li className="flex justify-between"><span className="text-gray-500">Warranty</span><span className="text-brand-dark font-medium">{quote.warranty}</span></li>
          </ul>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-400 mb-3">QUOTE TIMELINE</p>
          <ul className="space-y-3">
            {quote.timeline.map((t, i) => (
              <li key={i} className="flex gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-brand-dark">{t.label}</p>
                  <p className="text-[11px] text-gray-400">{t.date}{t.by ? ` · ${t.by}` : ""}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-4">
        <p className="text-xs font-semibold text-gray-400 px-5 pt-5 pb-3">ITEMS</p>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
            <tr>
              <th className="text-left px-5 py-2">Item</th>
              <th className="text-left px-5 py-2">Description</th>
              <th className="text-left px-5 py-2">Qty</th>
              <th className="text-left px-5 py-2">Unit Price</th>
              <th className="text-left px-5 py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {quote.items.map((item, i) => (
              <tr key={i} className="border-t border-gray-100">
                <td className="px-5 py-3 font-medium text-brand-dark">{item.name}</td>
                <td className="px-5 py-3 text-gray-600">{item.description}</td>
                <td className="px-5 py-3 text-gray-600">{item.qty}</td>
                <td className="px-5 py-3 text-gray-600">{formatNaira(item.unitPrice)}</td>
                <td className="px-5 py-3 font-medium text-brand-dark">{formatNaira(item.qty * item.unitPrice)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-5 py-4 border-t border-gray-100 flex justify-end">
          <div className="w-56 space-y-1 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{formatNaira(subtotal)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>VAT (7.5%)</span>
              <span>{formatNaira(vat)}</span>
            </div>
            <div className="flex justify-between font-bold text-brand-dark pt-2 border-t border-gray-100">
              <span>Total</span>
              <span>{formatNaira(total)}</span>
            </div>
          </div>
        </div>
      </div>

      {quote.customerNotes && (
        <div className="bg-gray-50 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-400 mb-2">CUSTOMER NOTES</p>
          <p className="text-sm text-gray-700">{quote.customerNotes}</p>
        </div>
      )}
    </div>
  );
}

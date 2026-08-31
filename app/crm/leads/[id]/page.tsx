import Link from "next/link";
import { notFound } from "next/navigation";
import { Mail, Phone, Globe, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { LEADS, getLead } from "@/lib/data/crm-demo";

export function generateStaticParams() {
  return LEADS.map((l) => ({ id: l.id }));
}

export default async function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lead = getLead(id);
  if (!lead) notFound();

  return (
    <div>
      <nav className="text-xs text-gray-500 mb-4">
        <Link href="/crm/leads" className="hover:text-brand-primary">Leads</Link> / {lead.name}
      </nav>

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-brand-dark">Lead Details</h1>
        <div className="flex gap-2">
          <Button variant="outline" className="border-gray-300 text-brand-dark text-sm rounded-md">Edit</Button>
          <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">Convert</Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-brand-primary-light text-brand-primary-dark flex items-center justify-center text-lg font-bold flex-shrink-0">
                {lead.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-brand-dark">{lead.name}</h2>
                  <Badge>New</Badge>
                </div>
                <p className="text-sm text-gray-500">{lead.companyInfo.industry} · {lead.company}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {lead.email}</span>
                  <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {lead.phone}</span>
                </div>
              </div>
            </div>

            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="activity">Activity</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
                <TabsTrigger value="files">Files</TabsTrigger>
              </TabsList>
              <TabsContent value="overview">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs font-semibold text-gray-400 mb-2">COMPANY INFORMATION</p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex justify-between"><span className="text-gray-500">Company</span><span className="text-brand-dark font-medium">{lead.company}</span></li>
                      <li className="flex justify-between"><span className="text-gray-500">Industry</span><span className="text-brand-dark font-medium">{lead.companyInfo.industry}</span></li>
                      <li className="flex justify-between"><span className="text-gray-500">Company Size</span><span className="text-brand-dark font-medium">{lead.companyInfo.size}</span></li>
                      <li className="flex justify-between items-center"><span className="text-gray-500 flex items-center gap-1"><Globe className="w-3.5 h-3.5" /> Website</span><span className="text-brand-primary font-medium">{lead.companyInfo.website}</span></li>
                      <li className="flex justify-between items-center"><span className="text-gray-500 flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Location</span><span className="text-brand-dark font-medium">{lead.companyInfo.location}</span></li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 mb-2">LEAD INFORMATION</p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex justify-between"><span className="text-gray-500">Interest</span><span className="text-brand-dark font-medium">{lead.interest.service}</span></li>
                      <li className="flex justify-between"><span className="text-gray-500">Budget</span><span className="text-brand-dark font-medium">{lead.interest.budget}</span></li>
                      <li className="flex justify-between"><span className="text-gray-500">Timeline</span><span className="text-brand-dark font-medium">{lead.interest.timeline}</span></li>
                    </ul>
                    <p className="text-xs font-semibold text-gray-400 mt-4 mb-2">CUSTOM FIELDS</p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex justify-between"><span className="text-gray-500">How did you hear about us?</span><span className="text-brand-dark font-medium">{lead.howHeard}</span></li>
                      <li className="flex justify-between"><span className="text-gray-500">Current Energy Source</span><span className="text-brand-dark font-medium">{lead.currentEnergySource}</span></li>
                      <li className="flex justify-between"><span className="text-gray-500">Monthly Energy Spend</span><span className="text-brand-dark font-medium">{lead.monthlySpend}</span></li>
                    </ul>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="activity">
                <p className="text-sm text-gray-500">No activity logged yet.</p>
              </TabsContent>
              <TabsContent value="notes">
                <p className="text-sm text-gray-500">No notes yet.</p>
              </TabsContent>
              <TabsContent value="files">
                <p className="text-sm text-gray-500">No files attached yet.</p>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        <div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6 text-center">
            <p className="text-xs font-semibold text-gray-400 mb-2">LEAD SCORE</p>
            <p className="text-3xl font-bold text-brand-primary mb-1">{lead.score} / 100</p>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-2">
              <div className="h-full bg-brand-primary" style={{ width: `${lead.score}%` }} />
            </div>
            {lead.score >= 70 && (
              <p className="text-[11px] font-medium text-amber-600">⭐ High potential lead</p>
            )}
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <p className="text-xs font-semibold text-gray-400 mb-3">DETAILS</p>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between"><span className="text-gray-500">Source</span><span className="text-brand-dark font-medium">{lead.source}</span></li>
              <li className="flex justify-between"><span className="text-gray-500">Owner</span><span className="text-brand-dark font-medium">{lead.owner}</span></li>
              <li className="flex justify-between"><span className="text-gray-500">Created</span><span className="text-brand-dark font-medium">{lead.created}</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

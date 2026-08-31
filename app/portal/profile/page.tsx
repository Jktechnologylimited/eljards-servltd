"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DEMO_CUSTOMER } from "@/lib/data/portal-demo";

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    fullName: DEMO_CUSTOMER.fullName,
    email: DEMO_CUSTOMER.email,
    phone: DEMO_CUSTOMER.phone,
    company: DEMO_CUSTOMER.company,
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-dark mb-1">Profile & Settings</h1>
      <p className="text-gray-500 mb-8">Manage your account settings and preferences.</p>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Profile Information</TabsTrigger>
          <TabsTrigger value="password">Change Password</TabsTrigger>
          <TabsTrigger value="notifications">Notification Preferences</TabsTrigger>
          <TabsTrigger value="payment">Payment Methods</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <div className="bg-white border border-gray-200 rounded-xl p-6 max-w-xl space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <Input value={profile.fullName} onChange={(e) => setProfile((p) => ({ ...p, fullName: e.target.value }))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <Input type="email" value={profile.email} onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <Input value={profile.phone} onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
              <Input value={profile.company} onChange={(e) => setProfile((p) => ({ ...p, company: e.target.value }))} />
            </div>
            <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg text-sm font-semibold">
              Save Changes
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="password">
          <div className="bg-white border border-gray-200 rounded-xl p-6 max-w-xl space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
              <Input type="password" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
              <Input type="password" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
              <Input type="password" />
            </div>
            <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg text-sm font-semibold">
              Update Password
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="notifications">
          <div className="bg-white border border-gray-200 rounded-xl p-6 max-w-xl space-y-4">
            {["Email Notifications", "SMS Notifications", "WhatsApp Notifications", "Push Notifications"].map((label) => (
              <label key={label} className="flex items-center justify-between text-sm text-gray-700">
                {label}
                <input type="checkbox" defaultChecked className="accent-brand-primary w-4 h-4" />
              </label>
            ))}
            <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg text-sm font-semibold">
              Save Preferences
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="payment">
          <div className="bg-white border border-gray-200 rounded-xl p-6 max-w-xl">
            <p className="text-sm text-gray-500">No saved payment methods yet.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

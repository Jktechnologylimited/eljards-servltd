"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MAINTENANCE_RECORDS } from "@/lib/data/projects-demo";

function statusVariant(status: string) {
  if (status === "Completed") return "success" as const;
  if (status === "In Progress") return "warning" as const;
  return "default" as const;
}

function MaintenanceTable({ status }: { status?: string }) {
  const rows = status ? MAINTENANCE_RECORDS.filter((r) => r.status === status) : MAINTENANCE_RECORDS;

  if (rows.length === 0) {
    return <p className="text-sm text-gray-400 text-center py-10">No records.</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Maintenance ID</TableHead>
          <TableHead>Project / System</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Schedule Date</TableHead>
          <TableHead>Engineer</TableHead>
          <TableHead>Status</TableHead>
          <TableHead />
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.id}>
            <TableCell className="font-medium text-brand-dark">{r.id}</TableCell>
            <TableCell>{r.project}</TableCell>
            <TableCell>{r.customer}</TableCell>
            <TableCell>{r.type}</TableCell>
            <TableCell>{r.scheduleDate}</TableCell>
            <TableCell>{r.engineer}</TableCell>
            <TableCell>
              <Badge variant={statusVariant(r.status)}>{r.status}</Badge>
            </TableCell>
            <TableCell>
              <button className="text-brand-primary text-sm font-semibold hover:underline">View</button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default function MaintenancePage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Maintenance</h1>
        <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm rounded-md">
          <Plus className="w-4 h-4 mr-1" /> Schedule Maintenance
        </Button>
      </div>
      <p className="text-gray-500 mb-6">Schedule and manage maintenance activities.</p>

      <Tabs defaultValue="upcoming">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="all">All</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming"><MaintenanceTable status="Upcoming" /></TabsContent>
        <TabsContent value="in-progress"><MaintenanceTable status="In Progress" /></TabsContent>
        <TabsContent value="completed"><MaintenanceTable status="Completed" /></TabsContent>
        <TabsContent value="all"><MaintenanceTable /></TabsContent>
      </Tabs>
    </div>
  );
}

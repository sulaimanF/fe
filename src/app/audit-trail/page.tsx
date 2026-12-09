"use client";

import { DataTable } from "@/components/tables/DataTables";
import { columns } from "@/components/tables/columns/auditTrailColumns";
import { Button } from "@/components/ui/button";
import { auditData } from "./data";

export default function AuditTrailPage() {
  return (
    <div>
      <div className="mb-5 flex justify-between">
        <h1 className="text-2xl font-bold">
          Audit Trail
        </h1>

        <Button className="bg-[#0D5EF4] hover:bg-[#0B4FD1]">
          Download Data
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={auditData}
      />
    </div>
    
  );
}
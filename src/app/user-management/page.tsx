"use client";

import { DataTable } from "@/components/tables/DataTables";
import { columns } from "@/components/tables/columns/userManagement";
import { Button } from "@/components/ui/button";
import { userData } from "./data";

export default function UserManagementPage() {
  return (
    <div>
      <div className="mb-5 flex justify-between">
        <h1 className="text-2xl font-bold">
          User Management
        </h1>

        <Button className="bg-[#0D5EF4] hover:bg-[#0B4FD1]">
          Download Data
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={userData}
      />
    </div>
    
  );
}
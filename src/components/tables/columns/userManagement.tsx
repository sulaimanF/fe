"use client";

import { ColumnDef } from "@tanstack/react-table";

export type UserManagement = {
  loginID: string;
  email: string;
  role: string;
  kantorWilayah: string;
  outlate: string;
};

export const columns: ColumnDef<UserManagement>[] = [
  {
    accessorKey: "loginID",
    header: "Login ID",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "role",
    header: "Role",
  },
  {
    accessorKey: "kantorWilayah",
    header: "Kantor Wilayah",
  },
  {
    accessorKey: "outlate",
    header: "Outlate",
  },
];
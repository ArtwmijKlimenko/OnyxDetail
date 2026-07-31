import type { Metadata } from "next";
import { AdminDashboard } from "./admin-dashboard";

export const metadata: Metadata = {
  title: "Owner overview · ONYX DETAIL",
  description: "A fictional owner dashboard for the ONYX DETAIL demo.",
};

export default function AdminPage() {
  return <AdminDashboard />;
}

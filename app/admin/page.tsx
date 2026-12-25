import type { Metadata } from "next";
import AdminInbox from "@/components/AdminInbox";

export const metadata: Metadata = { title: "Inquiry Inbox", robots: { index: false } };

export default function AdminPage() {
  return <AdminInbox />;
}

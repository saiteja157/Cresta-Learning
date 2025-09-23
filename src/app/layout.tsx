import type { Metadata } from "next";
import ClientLayout from "./Clientlayout";

export const metadata: Metadata = {
  title: "Cresta Learning",
  description: "Your chess learning platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ClientLayout>{children}</ClientLayout>;
}

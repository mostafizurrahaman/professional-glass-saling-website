import { cn } from "@/lib/utils";
import "./globals.css";
import AppLayout from "@/components/layouts/AppLayout";
import { poppins, lexend } from "@/configs/font";

export const metadata = {
  title: "Your App",
  description: "Your app description",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={cn(poppins.className, poppins.variable, "antialiased")}>
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}

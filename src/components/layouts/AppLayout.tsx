"use client";

import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import Header from "@/components/Header";

import { ReactNode } from "react";
import Footer from "@/app/(application)/footers/Footeone";
import FooterWhatsApp from "@/app/(application)/footers/FooterWithWhatsApp";

const queryClient = new QueryClient();

export default function RootLayoutClient({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <TooltipProvider>
          <Sonner />
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 pt-16">{children}</main>
            {/* <Footer /> */}
            <FooterWhatsApp />
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

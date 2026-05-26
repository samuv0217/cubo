import { MobileNav } from "@/components/shared/MobileNav";
import Link from "next/link";
import { Bell, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container flex h-16 items-center justify-between px-4 max-w-5xl mx-auto">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="bg-primary text-white p-1.5 rounded-lg">
              <span className="font-bold text-xl tracking-tighter">C</span>
            </div>
            <span className="font-bold text-2xl tracking-tight text-primary">Cubo</span>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-accent rounded-full border-2 border-white" />
            </Button>
            <div className="h-8 w-8 rounded-full bg-muted border border-border overflow-hidden">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" alt="Avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </header>
      
      <main className="flex-1 container max-w-5xl mx-auto px-4 py-6 mb-20 md:mb-0">
        {children}
      </main>

      <MobileNav />
    </div>
  );
}
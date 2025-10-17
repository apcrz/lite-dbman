"use client";

import { useEffect, useState } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";

export function AppTopbar() {
   const { theme, setTheme } = useTheme();
   const [mounted, setMounted] = useState(false);
   const pathname = usePathname();

   useEffect(() => {
      setMounted(true);
   }, []);

   const Icon = !mounted
      ? Sun
      : theme === "light"
         ? Moon
         : Sun;

   return (
      <header className="w-full h-14 border-b-0 flex items-center justify-between px-4 bg-background fixed top-0 left-0 z-50">
         <div className="flex items-center gap-2">
            <SidebarTrigger />
         </div>

         <div className="flex items-center gap-2">
            <Button
               size="icon"
               variant="ghost"
               onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
               <Icon className="h-4 w-4" />
            </Button>
         </div>
      </header>
   );
}

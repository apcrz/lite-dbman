'use client';

import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar";
import { Database, Table } from "lucide-react";
import Link from "next/link";
import { useDatabaseStore } from "@/lib/store";
import { useParams } from "next/navigation";

export const AppSidebar = () => {
   const tables = useDatabaseStore((state) => state.tables);
   const { state } = useSidebar();
   const isCollapsed = state === "collapsed";

   return (
      <Sidebar className={`fixed top-0 left-0 h-screen z-40 ${isCollapsed ? "w-14" : "w-64"} transition-all duration-300`} collapsible="icon">
         <SidebarContent>
            <div className="p-2 pt-4 border-b border-sidebar-border">
               {isCollapsed ? (
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mx-auto">
                     <Database className="h-4 w-4 text-primary-foreground" />
                  </div>
               ) : (
                  <div className="flex items-center gap-2">
                     <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <Database className="h-4 w-4 text-primary-foreground" />
                     </div>
                     <Link href="/" passHref>
                        <span className="font-semibold text-sidebar-foreground cursor-pointer hover:text-primary">
                           Lite Db-man
                        </span>
                     </Link>
                  </div>
               )}
            </div>
            <SidebarGroup>
               <SidebarGroupContent>
                  <SidebarMenu>
                     {Array.isArray(tables) && tables.length > 0 ? (
                        tables.map((table, index) => (
                           <SidebarMenuItem key={index} className="flex items-center gap-2">
                              <Table className="text-primary" />
                              <span>{table}</span>
                           </SidebarMenuItem>
                        ))
                     ) : (
                        <SidebarMenuItem className="flex items-center gap-2 text-muted-foreground">
                        Selecione um database ou crie uma nova conexão
                        </SidebarMenuItem>
                     )}
                  </SidebarMenu>
               </SidebarGroupContent>
            </SidebarGroup>
         </SidebarContent>
      </Sidebar>
   );
};

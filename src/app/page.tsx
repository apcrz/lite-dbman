'use client';
import { useEffect } from "react";
import { useDatabaseStore } from "@/lib/store";
import ConnectionManager from "@/components/ConnectionManager";

export default function HomePage() {
  const { clearTables } = useDatabaseStore();

  useEffect(() => { 
    clearTables();
  }, [clearTables]);

  return (
    <main className="p-6 max-w-7xl mx-auto">
      <ConnectionManager />
    </main>
  );
}

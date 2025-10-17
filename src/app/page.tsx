import ConnectionManager from "@/components/ConnectionManager";
import { AppTopbar } from "@/components/layout/AppTopbar";

export default function HomePage() {
  return (
    <main className="p-6 max-w-7xl mx-auto">
      <ConnectionManager />
    </main>
  );
}

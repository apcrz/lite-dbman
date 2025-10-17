'use client';

import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useDatabaseStore } from "@/lib/store";

export default function TableDetailPage() {
   const params = useParams();
   const { id, table } = params;

   const { setConnectionId, setSelectedTable } = useDatabaseStore();

   useEffect(() => {
      if (id) setConnectionId(Number(id));
      if (table) setSelectedTable(table);
   }, [id, table, setConnectionId, setSelectedTable]);

   return (
      <div className="p-4">
         <h1 className="text-2xl font-bold mb-4">Tabela selecionada:</h1>
         <p>
            Conexão ID: <strong>{id}</strong>
         </p>
         <p>
            Nome da tabela: <strong>{table}</strong>
         </p>

         {/* Aqui você pode colocar a tabela de dados da tabela */}
      </div>
   );
}

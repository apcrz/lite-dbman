"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getConfigById } from "@/lib/db";
import { useDatabaseStore } from "@/lib/store";

export default function TablesPage() {
   const { id } = useParams();
   const [connection, setConnection] = useState<any>(null);
   const { setTables } = useDatabaseStore();

   useEffect(() => {
      const fetchConnection = async () => {
         if (id && typeof id === 'string') {
            const config = await getConfigById(parseInt(id));
            setConnection(config);
         }
      };

      fetchConnection();
   }, [id]);

   useEffect(() => {
      if (connection) {
         const fetchTables = async () => {
            try {
               const res = await fetch("/api/tables", {
                  method: "POST",
                  headers: {
                     "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                     connectionDetails: connection,
                  }),
               });

               const data = await res.json();
               setTables(data.tables);
            } catch (error) {
               console.error("Erro ao buscar tabelas:", error);
            }
         };

         fetchTables();
      }
   }, [connection]);

   return (
      <div className="flex">
         <div>
            <p>ID da Conexão: {id}</p>
         </div>
      </div>
   );
}

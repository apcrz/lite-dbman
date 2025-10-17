import mysql from "mysql2/promise";

export async function getDbTables(connectionId: string): Promise<string[]> {
   const connection = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "senha",
      database: "nome_do_banco",
   });

   const [rows] = await connection.execute("SHOW TABLES");

   return rows.map((row: any) => Object.values(row)[0]);
}

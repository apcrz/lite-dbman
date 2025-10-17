import mysql from "mysql2/promise";

export async function POST(req: Request) {
   try {
      const { connectionDetails, tableName, page = 1, pageSize = 20 } = await req.json();

      const { host, user, password, database, port } = connectionDetails;

      const connection = await mysql.createConnection({
         host,
         user,
         password,
         database,
         port,
      });

      const offset = (page - 1) * pageSize;
      const [rows] = await connection.execute(
         `SELECT * FROM \`${tableName}\` LIMIT ? OFFSET ?`,
         [pageSize, offset]
      );

      const [[{ count }]] = await connection.execute(
         `SELECT COUNT(*) as count FROM \`${tableName}\``
      );

      await connection.end();

      return new Response(
         JSON.stringify({ data: rows, total: count }),
         { status: 200 }
      );
   } catch (error) {
      console.error("Erro ao buscar registros:", error);
      return new Response("Erro ao buscar registros", { status: 500 });
   }
}

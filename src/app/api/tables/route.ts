import mysql from 'mysql2/promise';

export async function POST(req: Request) {
   try {
      const { connectionDetails } = await req.json();
      const { host, user, password, database, port } = connectionDetails;

      const connection = await mysql.createConnection({
         host,
         user,
         password,
         database,
         port,
      });

      const [rows] = await connection.execute('SHOW TABLES');
      await connection.end(); 
      const tables = rows.map((row: any) => row[`Tables_in_${database}`]);
      return new Response(JSON.stringify({ tables }), { status: 200 });
   } catch (error) {
      console.error('Erro ao conectar no banco de dados:', error);
      return new Response('Erro ao buscar as tabelas', { status: 500 });
   }
}

import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

export async function POST(req: Request) {
   const body = await req.json();
   const { host, port, user, password, database } = body;

   try {
      const connection = await mysql.createConnection({
         host,
         port,
         user,
         password,
         database,
      });

      await connection.ping();

      await connection.end();

      return NextResponse.json({ success: true });
   } catch (error: any) {
      return NextResponse.json({ success: false, error: error.message }, { status: 400 });
   }
}

import { openDB } from "idb";

const DB_NAME = 'lite-db';
const STORE_NAME = 'connections';

export interface ConnectionConfig {
   id?: number;
   name: string;
   host: string;
   port: number;
   user: string;
   password: string;
   database: string;
   createdAt?: string;
}

export async function getDb() {
   return openDB(DB_NAME, 1, {
      upgrade(db) {
         if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
         }
      },
   });
}

export async function getConfigs(): Promise<ConnectionConfig[]> {
   const db = await getDb();
   return db.getAll(STORE_NAME);
}

export async function getConfigById(id: number): Promise<ConnectionConfig | undefined> {
   const db = await getDb();
   return db.get(STORE_NAME, id);
}

export async function addConfig(config: ConnectionConfig) {
   const db = await getDb();
   const newConfig = {
      ...config,
      createdAt: new Date().toISOString(),
   };
   return db.add(STORE_NAME, newConfig);
}

export async function updateConfig(config: ConnectionConfig) {
   if (!config.id) throw new Error('Config precisa ter um ID para ser atualizada');
   const db = await getDb();
   return db.put(STORE_NAME, config);
}

export async function deleteConfig(id: number) {
   const db = await getDb();
   return db.delete(STORE_NAME, id);
}

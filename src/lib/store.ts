import { create } from 'zustand';

interface DatabaseState {
   tables: string[];
   setTables: (tables: string[]) => void;
   clearTables: () => void;
}

export const useDatabaseStore = create<DatabaseState>((set) => ({
   tables: [],
   setTables: (tables) => set({ tables }),
   clearTables: () => set({ tables: [] }),
}));

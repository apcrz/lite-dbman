"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
   DialogDescription,
   DialogFooter,
   DialogTrigger,
} from "@/components/ui/dialog";
import { Edit, Trash } from "lucide-react";
import { Loader2 } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import { getConfigs, addConfig, updateConfig, deleteConfig } from "@/lib/db";
import Link from "next/link";

type ConnectionConfig = {
   id?: number;
   name: string;
   host: string;
   port: number;
   user: string;
   password: string;
   database: string;
};

export default function ConnectionManager() {
   const [configs, setConfigs] = useState<ConnectionConfig[]>([]);
   const [open, setOpen] = useState(false);
   const [form, setForm] = useState<ConnectionConfig>({
      name: "",
      host: "",
      port: 3306,
      user: "",
      password: "",
      database: "",
   });
   const [testing, setTesting] = useState(false);
   const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
   const [selectedConnectionId, setSelectedConnectionId] = useState<number | null>(null);

   useEffect(() => {
      loadConnections();
   }, []);

   async function loadConnections() {
      const data = await getConfigs();
      setConfigs(data);
   }

   async function handleSubmit(e: React.FormEvent) {
      e.preventDefault();
      const newConfig = { ...form };

      if (form.id) {
         await updateConfig(newConfig);
         toast.success("Conexão atualizada com sucesso!");
      } else {
         await addConfig(newConfig);
         toast.success("Conexão criada com sucesso!");
      }

      setForm({
         name: "",
         host: "",
         port: 3306,
         user: "",
         password: "",
         database: "",
      });
      setOpen(false);
      loadConnections();
   }

   async function handleTestConnection() {
      setTesting(true);

      try {
         const res = await fetch("/api/test-connection", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
               host: form.host,
               port: form.port,
               user: form.user,
               password: form.password,
               database: form.database,
            }),
         });

         const data = await res.json();
         if (data.success) {
            toast.success("Conexão bem-sucedida!");
         } else {
            toast.error(`Falha: ${data.error}`);
         }
      } catch (err) {
         toast.error("Erro inesperado ao testar conexão");
      } finally {
         setTesting(false);
      }
   }

   async function handleDelete(id: number) {
      try {
         await deleteConfig(id);
         toast.success("Conexão excluída com sucesso!");
         setOpenDeleteDialog(false);
         loadConnections();
      } catch (error) {
         toast.error("Erro ao excluir a conexão");
      }
   }

   function handleEdit(conn: ConnectionConfig) {
      setForm(conn);
      setOpen(true);
   }

   return (
      <div className="space-y-6">
         {/* Adicionar Conexão */}
         <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Conexões Salvas</h1>

            <Dialog open={open} onOpenChange={setOpen}>
               <DialogTrigger asChild>
                  <Button>Adicionar Conexão</Button>
               </DialogTrigger>
               <DialogContent>
                  <DialogHeader>
                     <DialogTitle>{form.id ? "Editar Conexão" : "Nova Conexão"}</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                     <div className="grid gap-2">
                        <Label htmlFor="name">Nome</Label>
                        <Input
                           id="name"
                           value={form.name}
                           onChange={(e) => setForm({ ...form, name: e.target.value })}
                           required
                        />
                     </div>
                     <div className="grid gap-2">
                        <Label htmlFor="host">Host</Label>
                        <Input
                           id="host"
                           value={form.host}
                           onChange={(e) => setForm({ ...form, host: e.target.value })}
                           required
                        />
                     </div>
                     <div className="grid gap-2">
                        <Label htmlFor="port">Porta</Label>
                        <Input
                           id="port"
                           type="number"
                           value={form.port}
                           onChange={(e) => setForm({ ...form, port: e.target.value })}
                           required
                        />
                     </div>
                     <div className="grid gap-2">
                        <Label htmlFor="user">Usuário</Label>
                        <Input
                           id="user"
                           value={form.user}
                           onChange={(e) => setForm({ ...form, user: e.target.value })}
                           required
                        />
                     </div>
                     <div className="grid gap-2">
                        <Label htmlFor="password">Senha</Label>
                        <Input
                           id="password"
                           type="password"
                           value={form.password}
                           onChange={(e) => setForm({ ...form, password: e.target.value })}
                        />
                     </div>
                     <div className="grid gap-2">
                        <Label htmlFor="database">Database</Label>
                        <Input
                           id="database"
                           value={form.database}
                           onChange={(e) => setForm({ ...form, database: e.target.value })}
                           required
                        />
                     </div>

                     <Button
                        type="button"
                        variant="secondary"
                        className="w-full"
                        onClick={handleTestConnection}
                        disabled={testing}
                     >
                        {testing ? (
                           <div className="flex items-center gap-2">
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Testando...
                           </div>
                        ) : (
                           "Testar Conexão"
                        )}
                     </Button>

                     <Button type="submit" className="w-full mt-2">
                        {form.id ? "Atualizar" : "Salvar"}
                     </Button>
                  </form>
               </DialogContent>
            </Dialog>
         </div>

         {/* Lista de Conexões */}
         <div className="w-full grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {configs.map((conn) => (
               <div
                  key={conn.id}
                  className="bg-white border rounded-lg shadow-lg hover:shadow-xl transition-shadow p-6 space-y-4 cursor-pointer"
               >
                  <Link href={`/tables/${conn.id}`} passHref>
                     <div>
                        <h3 className="text-xl font-semibold">{conn.name}</h3>
                        <p className="text-sm text-gray-500">
                           {conn.host}:{conn.port} • {conn.database}
                        </p>
                     </div>
                  </Link>

                  {/* Botões de ação */}
                  <div className="mt-4 flex justify-between gap-2">
                     <Button
                        variant="secondary"
                        size="sm"
                        className="flex gap-1 items-center"
                        onClick={() => handleEdit(conn)}
                     >
                        <Edit className="w-4 h-4" /> Editar
                     </Button>

                     <Button
                        variant="destructive"
                        size="sm"
                        className="flex gap-1 items-center"
                        onClick={() => {
                           setSelectedConnectionId(conn.id!);
                           setOpenDeleteDialog(true);
                        }}
                     >
                        <Trash className="w-4 h-4" /> Excluir
                     </Button>
                  </div>
               </div>
            ))}
         </div>

         {/* Dialog de Exclusão */}
         <Dialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
            <DialogContent>
               <DialogHeader>
                  <DialogTitle>Confirmar Exclusão</DialogTitle>
               </DialogHeader>
               <DialogDescription>
                  Tem certeza de que deseja excluir esta conexão? Esta ação não pode ser desfeita.
               </DialogDescription>
               <DialogFooter className="space-x-4">
                  <Button variant="outline" onClick={() => setOpenDeleteDialog(false)}>
                     Cancelar
                  </Button>
                  <Button
                     variant="destructive"
                     onClick={() => {
                        if (selectedConnectionId) {
                           handleDelete(selectedConnectionId);
                        }
                     }}
                  >
                     Excluir
                  </Button>
               </DialogFooter>
            </DialogContent>
         </Dialog>

         {/* Toasts de sucesso/erro */}
         <ToastContainer />
      </div>
   );
}

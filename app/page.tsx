"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Protected } from "../components/Protected";
import { ContactCard } from "../components/ContactCard";
import { useAuth } from "../context/AuthContext";
import { Contact } from "../types";
import { deleteContactRequest, fetchContacts, toggleFavorite } from "../lib/api";

export default function HomePage() {
  const { token } = useAuth();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [favoriteOnly, setFavoriteOnly] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<Contact | null>(null);

  const loadContacts = async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchContacts(token, favoriteOnly);
      const sorted = [...data].sort((a, b) => Number(b.isFavorite) - Number(a.isFavorite));
      setContacts(sorted);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erro ao buscar contatos";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, [token, favoriteOnly]);

  const handleToggleFavorite = async (id: string) => {
    if (!token) return;
    try {
      const updated = await toggleFavorite(token, id);
      setContacts((prev) => {
        const next = prev.map((c) => (c.id === id ? updated : c));
        return next.sort((a, b) => Number(b.isFavorite) - Number(a.isFavorite));
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erro ao favoritar contato";
      setError(message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!token) return;
    try {
      await deleteContactRequest(token, id);
      setContacts((prev) => prev.filter((c) => c.id !== id));
      setPendingDelete(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erro ao excluir contato";
      setError(message);
    }
  };

  return (
    <Protected>
      <main className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Meus contatos</h1>
          <Link
            href="/contacts/new"
            className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition"
          >
            Novo contato
          </Link>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFavoriteOnly(false)}
            className={`rounded-md px-3 py-1 border ${
              favoriteOnly
                ? "border-gray-300 dark:border-gray-700"
                : "border-blue-600 text-blue-600 dark:text-blue-400"
            }`}
          >
            Todos
          </button>
          <button
            onClick={() => setFavoriteOnly(true)}
            className={`rounded-md px-3 py-1 border ${
              favoriteOnly
                ? "border-blue-600 text-blue-600 dark:text-blue-400"
                : "border-gray-300 dark:border-gray-700"
            }`}
          >
            Favoritos
          </button>
        </div>
        {error && <p className="text-sm text-red-500">{error}</p>}
        {loading ? (
          <p>Carregando contatos...</p>
        ) : contacts.length === 0 ? (
          <p>Nenhum contato encontrado.</p>
        ) : (
          <div className="space-y-3">
            {contacts.map((contact) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                onToggleFavorite={handleToggleFavorite}
                onDelete={() => setPendingDelete(contact)}
              />
            ))}
          </div>
        )}
        {pendingDelete && (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/30">
              <h2 className="text-xl font-semibold text-white mb-2">Confirmar exclusão</h2>
              <p className="text-sm text-slate-300 mb-4">
                Tem certeza que deseja excluir o contato{" "}
                <span className="font-semibold text-white">{pendingDelete.name}</span>?
              </p>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setPendingDelete(null)}
                  className="pill-button text-sm text-slate-200 border-slate-700 hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => handleDelete(pendingDelete.id)}
                  className="rounded-xl px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-red-500 to-rose-500 shadow-lg shadow-red-500/30 hover:brightness-110 transition"
                >
                  Excluir
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </Protected>
  );
}

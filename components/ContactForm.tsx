"use client";

import { useState } from "react";
import { Contact } from "../types";
import { normalizePhone, formatPhoneNumber } from "../utils/phone";

type Props = {
  initialData?: Partial<Contact>;
  onSubmit: (data: { name: string; email: string; phone: string; isFavorite: boolean }) => Promise<void>;
  submitLabel: string;
};

export function ContactForm({ initialData, onSubmit, submitLabel }: Props) {
  const [name, setName] = useState(initialData?.name ?? "");
  const [email, setEmail] = useState(initialData?.email ?? "");
  const [phone, setPhone] = useState(
    initialData?.phone ? formatPhoneNumber(initialData.phone) : ""
  );
  const [isFavorite, setIsFavorite] = useState(initialData?.isFavorite ?? false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isValidPhone = (digits: string) => digits.length >= 10 && digits.length <= 11;

  const isValidEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim().toLowerCase());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleanedPhone = normalizePhone(phone);
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!name || !email || !phone) {
      setError("Preencha todos os campos obrigatórios.");
      return;
    }
    if (trimmedName.length < 2) {
      setError("Nome deve ter pelo menos 2 caracteres.");
      return;
    }
    if (!isValidEmail(trimmedEmail)) {
      setError("Informe um email válido.");
      return;
    }
    if (!isValidPhone(cleanedPhone)) {
      setError("Informe um telefone válido com DDD.");
      return;
    }
    setLoading(true);
    try {
      await onSubmit({
        name: trimmedName,
        email: trimmedEmail,
        phone: cleanedPhone,
        isFavorite
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erro ao salvar contato.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1 text-slate-600 dark:text-slate-300">Nome</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input-modern"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1 text-slate-600 dark:text-slate-300">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input-modern"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1 text-slate-600 dark:text-slate-300">Telefone</label>
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(formatPhoneNumber(e.target.value))}
          inputMode="tel"
          placeholder="(11) 98888-7777"
          className="input-modern"
          required
        />
      </div>
      <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
        <input
          type="checkbox"
          checked={isFavorite}
          onChange={(e) => setIsFavorite(e.target.checked)}
          className="h-4 w-4 accent-blue-600"
        />
        Marcar como favorito
      </label>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-500 px-4 py-3 text-white font-semibold shadow-lg shadow-blue-500/25 hover:brightness-105 transition"
      >
        {loading ? "Salvando..." : submitLabel}
      </button>
    </form>
  );
}

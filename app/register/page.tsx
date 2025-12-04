"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail.toLowerCase());

    if (trimmedName.length < 2) {
      setError("Nome deve ter pelo menos 2 caracteres.");
      return;
    }
    if (!isEmailValid) {
      setError("Informe um email válido.");
      return;
    }
    if (password.length < 6) {
      setError("Senha deve ter pelo menos 6 caracteres.");
      return;
    }

    setLoading(true);
    try {
      await register(trimmedName, trimmedEmail, password);
      router.push("/");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erro ao cadastrar";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto">
      <div className="space-y-2 mb-6">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
          criar conta
        </p>
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">
          Comece a organizar seus contatos
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Cadastre-se para salvar contatos e marcar favoritos.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-slate-600 dark:text-slate-300">
              Nome
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-modern"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-slate-600 dark:text-slate-300">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-modern"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-slate-600 dark:text-slate-300">
              Senha
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-modern"
              required
            />
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Mínimo de 6 caracteres.
            </p>
          </div>
        </div>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button type="submit" disabled={loading} className="primary-cta w-full">
          {loading ? "Salvando..." : "Criar conta"}
        </button>
      </form>
      <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
        Já tem conta?{" "}
        <Link href="/login" className="text-blue-500 dark:text-blue-300">
          Entrar
        </Link>
      </p>
    </div>
  );
}

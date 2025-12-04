"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Protected } from "../../../../components/Protected";
import { ContactForm } from "../../../../components/ContactForm";
import { useAuth } from "../../../../context/AuthContext";
import { fetchContact, updateContact } from "../../../../lib/api";
import { Contact } from "../../../../types";

export default function EditContactPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const { token } = useAuth();
  const router = useRouter();
  const [contact, setContact] = useState<Contact | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!token || !id) return;
      try {
        const data = await fetchContact(token, id);
        setContact(data);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Erro ao carregar contato";
        setError(message);
      }
    };
    load();
  }, [id, token]);

  const handleSubmit = async (data: {
    name: string;
    email: string;
    phone: string;
    isFavorite: boolean;
  }) => {
    if (!token || !id) return;
    await updateContact(token, id, data);
    router.push("/");
  };

  return (
    <Protected>
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">Editar contato</h1>
        {error && <p className="text-sm text-red-500">{error}</p>}
        {!contact ? (
          <p>Carregando...</p>
        ) : (
          <ContactForm initialData={contact} onSubmit={handleSubmit} submitLabel="Salvar alterações" />
        )}
      </div>
    </Protected>
  );
}

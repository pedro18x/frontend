"use client";

import { useRouter } from "next/navigation";
import { Protected } from "../../../components/Protected";
import { ContactForm } from "../../../components/ContactForm";
import { useAuth } from "../../../context/AuthContext";
import { createContact } from "../../../lib/api";

export default function NewContactPage() {
  const { token } = useAuth();
  const router = useRouter();

  const handleSubmit = async (data: {
    name: string;
    email: string;
    phone: string;
    isFavorite: boolean;
  }) => {
    if (!token) return;
    await createContact(token, data);
    router.push("/");
  };

  return (
    <Protected>
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">Novo contato</h1>
        <ContactForm onSubmit={handleSubmit} submitLabel="Criar contato" />
      </div>
    </Protected>
  );
}

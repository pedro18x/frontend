"use client";

import Link from "next/link";
import { Contact } from "../types";
import { formatPhoneNumber } from "../utils/phone";

type Props = {
  contact: Contact;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
};

export function ContactCard({ contact, onToggleFavorite, onDelete }: Props) {
  const phoneFormatted = formatPhoneNumber(contact.phone);

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 dark:bg-slate-900/40 p-4 md:p-5 shadow-lg shadow-blue-500/5 backdrop-blur">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-lg flex items-center gap-2 text-slate-900 dark:text-slate-100">
            {contact.name}
            <button
              onClick={() => onToggleFavorite(contact.id)}
              className={`text-lg transition transform hover:scale-110 ${
                contact.isFavorite ? "text-amber-400 drop-shadow" : "text-slate-400"
              }`}
              aria-label="Favoritar contato"
              title="Favoritar contato"
            >
              {contact.isFavorite ? "⭐" : "☆"}
            </button>
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300">{contact.email}</p>
          <p className="text-sm text-slate-600 dark:text-slate-300">{phoneFormatted}</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`/contacts/${contact.id}/edit`}
            className="pill-button text-sm"
          >
            Editar
          </Link>
          <button
            onClick={() => onDelete(contact.id)}
            className="pill-button text-sm border-red-400/50 text-red-500 hover:text-red-400 hover:border-red-400"
          >
            Excluir
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CATEGORIES } from "@/libt/types";

export interface BookFormValues {
  title: string;
  author: string;
  isbn: string;
  category: string;
  publicationYear: string;
  description: string;
}

const EMPTY_VALUES: BookFormValues = {
  title: "",
  author: "",
  isbn: "",
  category: "",
  publicationYear: "",
  description: "",
};


function validate(values: BookFormValues) {
  const errors: Partial<Record<keyof BookFormValues, string>> = {};

  if (values.title.trim().length < 3) {
    errors.title = "Le titre doit contenir au moins 3 caractères.";
  }
  if (values.author.trim().length === 0) {
    errors.author = "L'auteur est obligatoire.";
  }
  if (values.isbn.trim().length === 0) {
    errors.isbn = "L'ISBN est obligatoire.";
  }
  if (values.category.trim().length === 0) {
    errors.category = "Choisissez une catégorie.";
  }
  const year = Number(values.publicationYear);
  if (
    !values.publicationYear ||
    Number.isNaN(year) ||
    year < 1400 ||
    year > new Date().getFullYear()
  ) {
    errors.publicationYear = "Entrez une année valide.";
  }
  if (values.description.trim().length < 10) {
    errors.description = "La description doit contenir au moins 10 caractères.";
  }

  return errors;
}

export default function BookForm({
  mode,
  initialValues,
  bookId,
}: {
  mode: "create" | "edit";
  initialValues?: BookFormValues;
  bookId?: string;
}) {
  const router = useRouter();
  const [values, setValues] = useState<BookFormValues>(
    initialValues ?? EMPTY_VALUES,
  );
  const [serverError, setServerError] = useState<string | null>(null);
  const [errors, setErrors] = useState<
    Partial<Record<keyof BookFormValues, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);

  function update<K extends keyof BookFormValues>(
    key: K,
    value: BookFormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setServerError(null);

    try {
      const response = await fetch(
        mode === "create" ? "/api/books" : `/api/books/${bookId}`,
        {
          method: mode === "create" ? "POST" : "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...values,
            publicationYear: Number(values.publicationYear),
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        setServerError(result.error ?? "Une erreur est survenue.");
        setSubmitting(false);
        return;
      }

      if (mode === "create") {
        router.push("/");
      } else {
        router.push(`/books/${bookId}`);
      }
      router.refresh();
    } catch (err) {
      setServerError("Impossible de contacter le serveur.");
      setSubmitting(false);
    }
  }

  const fieldClass = (hasError: boolean) =>
    `w-full bg-card border rounded-sm px-3.5 py-2.5 font-body text-sm text-ink placeholder:text-ink-soft/40 focus:outline-none focus:ring-2 transition-shadow ${
      hasError
        ? "border-rust focus:ring-rust/40 focus:border-rust"
        : "border-line focus:ring-brass focus:border-brass"
    }`;

  const labelClass =
    "block font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ink-soft mb-1.5";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div>
        <label htmlFor="title" className={labelClass}>
          Titre <span className="text-rust">*</span>
        </label>
        <input
          id="title"
          type="text"
          value={values.title}
          onChange={(e) => update("title", e.target.value)}
          placeholder="Le Comte de Monte-Cristo"
          className={fieldClass(!!errors.title)}
        />
        {errors.title && (
          <p className="mt-1.5 text-xs text-rust font-body">{errors.title}</p>
        )}
      </div>
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="author" className={labelClass}>
            Auteur <span className="text-rust">*</span>
          </label>
          <input
            id="author"
            type="text"
            value={values.author}
            onChange={(e) => update("author", e.target.value)}
            placeholder="Alexandre Dumas"
            className={fieldClass(!!errors.author)}
          />
          {errors.author && (
            <p className="mt-1.5 text-xs text-rust font-body">
              {errors.author}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="isbn" className={labelClass}>
            ISBN <span className="text-rust">*</span>
          </label>
          <input
            id="isbn"
            type="text"
            value={values.isbn}
            onChange={(e) => update("isbn", e.target.value)}
            placeholder="978-2-07-041419-3"
            className={`${fieldClass(!!errors.isbn)} font-mono`}
          />
          {errors.isbn && (
            <p className="mt-1.5 text-xs text-rust font-body">{errors.isbn}</p>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="category" className={labelClass}>
            Catégorie <span className="text-rust">*</span>
          </label>
          <select
            id="category"
            value={values.category}
            onChange={(e) => update("category", e.target.value)}
            className={fieldClass(!!errors.category)}
          >
            <option value="">Sélectionner…</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="mt-1.5 text-xs text-rust font-body">
              {errors.category}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="year" className={labelClass}>
            Année de publication <span className="text-rust">*</span>
          </label>
          <input
            id="year"
            type="number"
            value={values.publicationYear}
            onChange={(e) => update("publicationYear", e.target.value)}
            placeholder="1844"
            className={`${fieldClass(!!errors.publicationYear)} font-mono`}
          />
          {errors.publicationYear && (
            <p className="mt-1.5 text-xs text-rust font-body">
              {errors.publicationYear}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="description" className={labelClass}>
          Description <span className="text-rust">*</span>
        </label>
        <textarea
          id="description"
          rows={5}
          value={values.description}
          onChange={(e) => update("description", e.target.value)}
          placeholder="Résumé de l'ouvrage…"
          className={`${fieldClass(!!errors.description)} resize-none`}
        />
        {errors.description && (
          <p className="mt-1.5 text-xs text-rust font-body">
            {errors.description}
          </p>
        )}
      </div>

      <div className="flex items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-sm bg-forest hover:bg-forest-dark disabled:opacity-60 text-parchment font-semibold px-5 py-2.5 text-sm transition-colors"
        >
          {submitting
            ? "Enregistrement…"
            : mode === "create"
              ? "Ajouter le livre"
              : "Enregistrer les modifications"}
        </button>
        <Link
          href="/"
          className="text-sm font-semibold text-ink-soft hover:text-ink underline underline-offset-4"
        >
          Annuler
        </Link>
      </div>
      {serverError && (
        <p className="text-sm text-rust font-body -mt-2">{serverError}</p>
      )}
    </form>
  );
}

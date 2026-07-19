"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function useDeleteBook() {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>();
  async function deleteBook(id: string): Promise<boolean> {
    setDeleting(true);
    setDeleteError(null);

    try {
      const response = await fetch(`/api/books/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();
      
      if (!response.ok) {
        setDeleteError(result.error ?? "Impossible de supprimer ce livre.");
        setDeleting(false);
        return false;
      }

      setDeleting(false);
      router.refresh();
      return true;
    } catch (err) {
      setDeleteError("Impossible de contacter le serveur.");
      setDeleting(false);
      return false;
    }
  }

  return { deleteBook, deleting, setDeleting, deleteError };
}

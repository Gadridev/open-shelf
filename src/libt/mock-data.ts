import { Book } from "./types";

// NOTE — this is placeholder data only.
// Once we build the Route Handlers + MongoDB/Mongoose model, the pages
// currently importing from here will switch to real fetch() calls.
export const MOCK_BOOKS: Book[] = [
  {
    _id: "1",
    title: "Les Racines du ciel",
    author: "Romain Gary",
    isbn: "978-2-07-036805-1",
    category: "Roman",
    publicationYear: 1956,
    description:
      "Un roman sur la défense des éléphants d'Afrique et, à travers eux, de toute forme de liberté menacée.",
    available: true,
    createdAt: "2024-01-12",
    updatedAt: "2024-01-12",
  },
  {
    _id: "2",
    title: "Dune",
    author: "Frank Herbert",
    isbn: "978-2-266-23324-9",
    category: "Science-fiction",
    publicationYear: 1965,
    description:
      _"Sur la planète désertique Arrakis, Paul Atréides doit apprendre à survivre parmi les Fremen pour venger sa famille.",
    available: false,
    createdAt: "2024-01-15",
    updatedAt: "2024-03-02",
  },
  {
    _id: "3",
    title: "Une histoire populaire de France",
    author: "Gérard Noiriel",
    isbn: "978-2-7021-6161-1",
    category: "Histoire",
    publicationYear: 2018,
    description:
      "Une relecture de l'histoire de France du point de vue des classes populaires plutôt que des seuls grands récits nationaux.",
    available: true,
    createdAt: "2024-02-01",
    updatedAt: "2024-02-01",
  },
  {
    _id: "4",
    title: "Calligrammes",
    author: "Guillaume Apollinaire",
    isbn: "978-2-07-030253-6",
    category: "Poésie",
    publicationYear: 1918,
    description:
      "Recueil de poèmes où le texte dessine parfois la forme même de son sujet, entre tradition et avant-garde.",
    available: true,
    createdAt: "2024-02-10",
    updatedAt: "2024-02-10",
  },
  {
    _id: "5",
    title: "Sapiens — Une brève histoire de l'humanité",
    author: "Yuval Noah Harari",
    isbn: "978-2-226-25701-7",
    category: "Essai",
    publicationYear: 2011,
    description:
      "Un panorama de l'histoire humaine, de la révolution cognitive à la révolution biotechnologique.",
    available: false,
    createdAt: "2024-02-18",
    updatedAt: "2024-04-01",
  },
  {
    _id: "6",
    title: "Le Petit Prince",
    author: "Antoine de Saint-Exupéry",
    isbn: "978-2-07-040857-4",
    category: "Jeunesse",
    publicationYear: 1943,
    description:
      "Un aviateur en panne dans le désert rencontre un petit prince venu d'une autre planète.",
    available: true,
    createdAt: "2024-03-01",
    updatedAt: "2024-03-01",
  },
  {
    _id: "7",
    title: "L'Arabe du futur",
    author: "Riad Sattouf",
    isbn: "978-2-84414-971-4",
    category: "Bande dessinée",
    publicationYear: 2014,
    description:
      "Chronique autobiographique d'une enfance partagée entre la Libye, la Syrie et la Bretagne.",
    available: true,
    createdAt: "2024-03-10",
    updatedAt: "2024-03-10",
  },
  {
    _id: "8",
    title: "Einstein, sa vie et son univers",
    author: "Walter Isaacson",
    isbn: "978-2-253-15769-2",
    category: "Biographie",
    publicationYear: 2007,
    description:
      "Une biographie qui retrace la vie du physicien, entre non-conformisme et quête d'une théorie du tout.",
    available: false,
    createdAt: "2024-03-14",
    updatedAt: "2024-04-20",
  },
  {
    _id: "9",
    title: "La Horde du contrevent",
    author: "Alain Damasio",
    isbn: "978-2-330-04089-4",
    category: "Science-fiction",
    publicationYear: 2004,
    description:
      "Une horde de marcheurs remonte le vent jusqu'à sa source, sur une planète balayée par des vents extrêmes.",
    available: true,
    createdAt: "2024-03-22",
    updatedAt: "2024-03-22",
  },
  {
    _id: "10",
    title: "Le Comte de Monte-Cristo",
    author: "Alexandre Dumas",
    isbn: "978-2-07-041419-3",
    category: "Roman",
    publicationYear: 1844,
    description:
      "Trahi et emprisonné à tort, Edmond Dantès s'évade et se venge méthodiquement de ceux qui l'ont perdu.",
    available: true,
    createdAt: "2024-04-02",
    updatedAt: "2024-04-02",
  },
];

export function getBookById(id: string): Book | undefined {
  return MOCK_BOOKS.find((b) => b._id === id);
}

// Each category gets a fixed "spine" color, like color-coded shelving.
export const CATEGORY_SPINE: Record<string, string> = {
  Roman: "#7a3b2e",
  "Science-fiction": "#2f4a6b",
  Histoire: "#8a6a2f",
  Poésie: "#6b3b6b",
  Essai: "#3b5c4a",
  Jeunesse: "#b8863b",
  "Bande dessinée": "#a13d2b",
  Biographie: "#46543c",
};

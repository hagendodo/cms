import { create } from "zustand";

// Tipe data untuk artikel
export interface Article {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

// Tipe data untuk state store
interface ArticleState {
  articles: Article[];
  isLoading: boolean;
  error: string | null;
  isDeleteModalOpen: boolean;
  articleToDeleteId: string | null;

  // Actions
  fetchArticles: () => Promise<void>;
  addArticle: (articleData: Omit<Article, "id">) => Promise<void>;
  updateArticle: (articleData: Article) => Promise<void>;
  deleteArticle: () => Promise<void>;
  openDeleteModal: (id: string) => void;
  closeDeleteModal: () => void;
}

// --- Data Mock ---
// Data awal untuk simulasi
const MOCK_ARTICLES: Article[] = [
  {
    id: "1",
    name: "Abstract Cube",
    description: "Blok 3D modern untuk desain Anda.",
    imageUrl: "https://placehold.co/600x400/3B82F6/FFFFFF?text=Article+1",
  },
  {
    id: "2",
    name: "Fluid Sphere",
    description: "Bentuk dinamis dengan gradien yang cerah.",
    imageUrl: "https://placehold.co/600x400/10B981/FFFFFF?text=Article+2",
  },
  {
    id: "3",
    name: "Geometric Pyramid",
    description: "Struktur minimalis untuk latar belakang.",
    imageUrl: "https://placehold.co/600x400/F59E0B/FFFFFF?text=Article+3",
  },
  {
    id: "4",
    name: "Crystal Shard",
    description: "Elemen tajam dan jernih.",
    imageUrl: "https://placehold.co/600x400/EC4899/FFFFFF?text=Article+4",
  },
];
// --- Akhir Data Mock ---

export const useArticleStore = create<ArticleState>((set, get) => ({
  // --- Initial State ---
  articles: [],
  isLoading: false,
  error: null,
  isDeleteModalOpen: false,
  articleToDeleteId: null,

  // --- Actions ---

  // Mensimulasikan pengambilan data
  fetchArticles: async () => {
    set({ isLoading: true, error: null });
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulasi delay
    set({ articles: MOCK_ARTICLES, isLoading: false });
  },

  // Menambah artikel (simulasi)
  addArticle: async (articleData) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newArticle: Article = {
      ...articleData,
      id: (get().articles.length + 1).toString(), // ID dummy
    };
    set((state) => ({
      articles: [newArticle, ...state.articles],
      isLoading: false,
    }));
  },

  // Memperbarui artikel (simulasi)
  updateArticle: async (articleData) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 500));
    set((state) => ({
      articles: state.articles.map((p) =>
        p.id === articleData.id ? articleData : p
      ),
      isLoading: false,
    }));
  },

  // Menghapus artikel (simulasi)
  deleteArticle: async () => {
    const idToDelete = get().articleToDeleteId;
    if (!idToDelete) return;

    set({ isLoading: true, isDeleteModalOpen: false });
    await new Promise((resolve) => setTimeout(resolve, 500));
    set((state) => ({
      articles: state.articles.filter((p) => p.id !== idToDelete),
      isLoading: false,
      articleToDeleteId: null,
    }));
  },

  // Mengontrol modal
  openDeleteModal: (id) => {
    set({ isDeleteModalOpen: true, articleToDeleteId: id });
  },
  closeDeleteModal: () => {
    set({ isDeleteModalOpen: false, articleToDeleteId: null });
  },
}));

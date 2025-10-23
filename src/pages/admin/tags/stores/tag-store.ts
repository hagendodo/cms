import { create } from "zustand";

// Tipe data untuk tag
export interface Tag {
  id: string;
  tag: string;
}

// Tipe data untuk state store
interface TagState {
  tags: Tag[];
  isLoading: boolean;
  error: string | null;
  isDeleteModalOpen: boolean;
  tagToDeleteId: string | null;

  // Actions
  fetchTags: () => Promise<void>;
  addTag: (tagData: Omit<Tag, "id">) => Promise<void>;
  updateTag: (tagData: Tag) => Promise<void>;
  deleteTag: () => Promise<void>;
  openDeleteModal: (id: string) => void;
  closeDeleteModal: () => void;
}

// --- Data Mock ---
// Data awal untuk simulasi
const MOCK_TAGS: Tag[] = [
  { id: "1", tag: "Technology" },
  { id: "2", tag: "Health" },
  { id: "3", tag: "Finance" },
  { id: "4", tag: "Art" },
];
// --- Akhir Data Mock ---

export const useTagStore = create<TagState>((set, get) => ({
  // --- Initial State ---
  tags: [],
  isLoading: false,
  error: null,
  isDeleteModalOpen: false,
  tagToDeleteId: null,

  // --- Actions ---

  // Mensimulasikan pengambilan data
  fetchTags: async () => {
    set({ isLoading: true, error: null });
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulasi delay
    set({ tags: MOCK_TAGS, isLoading: false });
  },

  // Menambah tag (simulasi)
  addTag: async (tagData) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newTag: Tag = {
      ...tagData,
      id: (get().tags.length + 1).toString(), // ID dummy
    };
    set((state) => ({
      tags: [newTag, ...state.tags],
      isLoading: false,
    }));
  },

  // Memperbarui tag (simulasi)
  updateTag: async (tagData) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 500));
    set((state) => ({
      tags: state.tags.map((p) => (p.id === tagData.id ? tagData : p)),
      isLoading: false,
    }));
  },

  // Menghapus tag (simulasi)
  deleteTag: async () => {
    const idToDelete = get().tagToDeleteId;
    if (!idToDelete) return;

    set({ isLoading: true, isDeleteModalOpen: false });
    await new Promise((resolve) => setTimeout(resolve, 500));
    set((state) => ({
      tags: state.tags.filter((p) => p.id !== idToDelete),
      isLoading: false,
      tagToDeleteId: null,
    }));
  },

  // Mengontrol modal
  openDeleteModal: (id) => {
    set({ isDeleteModalOpen: true, tagToDeleteId: id });
  },
  closeDeleteModal: () => {
    set({ isDeleteModalOpen: false, tagToDeleteId: null });
  },
}));

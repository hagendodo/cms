import { create } from "zustand";

// Tipe data untuk banner
export interface Banner {
  id: string;
  title: string;
  imageUrl: string;
  duration: number;
}

// Tipe data untuk state store
interface BannerState {
  banners: Banner[];
  isLoading: boolean;
  error: string | null;
  isDeleteModalOpen: boolean;
  bannerToDeleteId: string | null;

  // Actions
  fetchBanners: () => Promise<void>;
  addBanner: (bannerData: Omit<Banner, "id">) => Promise<void>;
  updateBanner: (bannerData: Banner) => Promise<void>;
  deleteBanner: () => Promise<void>;
  openDeleteModal: (id: string) => void;
  closeDeleteModal: () => void;
}

// --- Data Mock ---
// Data awal untuk simulasi
const MOCK_BANNERS: Banner[] = [
  {
    id: "1",
    title: "Summer Sale",
    imageUrl: "https://placehold.co/1200x400/3B82F6/FFFFFF?text=Summer+Sale",
    duration: 5,
  },
  {
    id: "2",
    title: "New Arrivals",
    imageUrl: "https://placehold.co/1200x400/10B981/FFFFFF?text=New+Arrivals",
    duration: 7,
  },
  {
    id: "3",
    title: "Flash Deal",
    imageUrl: "https://placehold.co/1200x400/F59E0B/FFFFFF?text=Flash+Deal",
    duration: 3,
  },
];
// --- Akhir Data Mock ---

export const useBannerStore = create<BannerState>((set, get) => ({
  // --- Initial State ---
  banners: [],
  isLoading: false,
  error: null,
  isDeleteModalOpen: false,
  bannerToDeleteId: null,

  // --- Actions ---

  // Mensimulasikan pengambilan data
  fetchBanners: async () => {
    set({ isLoading: true, error: null });
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulasi delay
    set({ banners: MOCK_BANNERS, isLoading: false });
  },

  // Menambah banner (simulasi)
  addBanner: async (bannerData) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newBanner: Banner = {
      ...bannerData,
      id: (get().banners.length + 1).toString(), // ID dummy
    };
    set((state) => ({
      banners: [newBanner, ...state.banners],
      isLoading: false,
    }));
  },

  // Memperbarui banner (simulasi)
  updateBanner: async (bannerData) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 500));
    set((state) => ({
      banners: state.banners.map((p) =>
        p.id === bannerData.id ? bannerData : p
      ),
      isLoading: false,
    }));
  },

  // Menghapus banner (simulasi)
  deleteBanner: async () => {
    const idToDelete = get().bannerToDeleteId;
    if (!idToDelete) return;

    set({ isLoading: true, isDeleteModalOpen: false });
    await new Promise((resolve) => setTimeout(resolve, 500));
    set((state) => ({
      banners: state.banners.filter((p) => p.id !== idToDelete),
      isLoading: false,
      bannerToDeleteId: null,
    }));
  },

  // Mengontrol modal
  openDeleteModal: (id) => {
    set({ isDeleteModalOpen: true, bannerToDeleteId: id });
  },
  closeDeleteModal: () => {
    set({ isDeleteModalOpen: false, bannerToDeleteId: null });
  },
}));

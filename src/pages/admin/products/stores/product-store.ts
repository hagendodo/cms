import { create } from "zustand";

// Tipe data untuk produk
export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

// Tipe data untuk state store
interface ProductState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  isDeleteModalOpen: boolean;
  productToDeleteId: string | null;

  // Actions
  fetchProducts: () => Promise<void>;
  addProduct: (productData: Omit<Product, "id">) => Promise<void>;
  updateProduct: (productData: Product) => Promise<void>;
  deleteProduct: () => Promise<void>;
  openDeleteModal: (id: string) => void;
  closeDeleteModal: () => void;
}

// --- Data Mock ---
// Data awal untuk simulasi
const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Abstract Cube",
    description: "Blok 3D modern untuk desain Anda.",
    imageUrl: "https://placehold.co/600x400/3B82F6/FFFFFF?text=Product+1",
  },
  {
    id: "2",
    name: "Fluid Sphere",
    description: "Bentuk dinamis dengan gradien yang cerah.",
    imageUrl: "https://placehold.co/600x400/10B981/FFFFFF?text=Product+2",
  },
  {
    id: "3",
    name: "Geometric Pyramid",
    description: "Struktur minimalis untuk latar belakang.",
    imageUrl: "https://placehold.co/600x400/F59E0B/FFFFFF?text=Product+3",
  },
  {
    id: "4",
    name: "Crystal Shard",
    description: "Elemen tajam dan jernih.",
    imageUrl: "https://placehold.co/600x400/EC4899/FFFFFF?text=Product+4",
  },
];
// --- Akhir Data Mock ---

export const useProductStore = create<ProductState>((set, get) => ({
  // --- Initial State ---
  products: [],
  isLoading: false,
  error: null,
  isDeleteModalOpen: false,
  productToDeleteId: null,

  // --- Actions ---

  // Mensimulasikan pengambilan data
  fetchProducts: async () => {
    set({ isLoading: true, error: null });
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulasi delay
    set({ products: MOCK_PRODUCTS, isLoading: false });
  },

  // Menambah produk (simulasi)
  addProduct: async (productData) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newProduct: Product = {
      ...productData,
      id: (get().products.length + 1).toString(), // ID dummy
    };
    set((state) => ({
      products: [newProduct, ...state.products],
      isLoading: false,
    }));
  },

  // Memperbarui produk (simulasi)
  updateProduct: async (productData) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 500));
    set((state) => ({
      products: state.products.map((p) =>
        p.id === productData.id ? productData : p
      ),
      isLoading: false,
    }));
  },

  // Menghapus produk (simulasi)
  deleteProduct: async () => {
    const idToDelete = get().productToDeleteId;
    if (!idToDelete) return;

    set({ isLoading: true, isDeleteModalOpen: false });
    await new Promise((resolve) => setTimeout(resolve, 500));
    set((state) => ({
      products: state.products.filter((p) => p.id !== idToDelete),
      isLoading: false,
      productToDeleteId: null,
    }));
  },

  // Mengontrol modal
  openDeleteModal: (id) => {
    set({ isDeleteModalOpen: true, productToDeleteId: id });
  },
  closeDeleteModal: () => {
    set({ isDeleteModalOpen: false, productToDeleteId: null });
  },
}));

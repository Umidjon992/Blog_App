import { create } from "zustand";

const INITIAL_POSTS = [
  {
    id: 1,
    title: "Zustand bilan state management",
    body: "Zustand — React uchun eng oddiy va kuchli global state menejment kutubxonasi. Redux ga qaraganda ancha sodda va kamroq kod yozish talab qiladi.",
  },
  {
    id: 2,
    title: "React hooks haqida",
    body: "useState, useEffect, useCallback — bular React ning asosiy hooklari. Ularni to'g'ri ishlatish komponentlarni tezroq va tozaroq qiladi.",
  },
  {
    id: 3,
    title: "Tailwind CSS ustunliklari",
    body: "Tailwind utility-first CSS framework bo'lib, har qanday dizaynni tez va oson yaratishga yordam beradi. Class nomlari intuitiv va eslab qolish oson.",
  },
  {
    id: 4,
    title: "Axios bilan API so'rovlari",
    body: "Axios fetch ga qaraganda qulay — interceptors, avtomatik JSON parse, xatoliklarni boshqarish kabi imkoniyatlar mavjud.",
  },
  {
    id: 5,
    title: "JavaScript async/await",
    body: "Async/await Promise asosida ishlaydi va asinxron kodni sinxron kabi o'qilishi mumkin bo'lgan tarzda yozish imkonini beradi.",
  },
  {
    id: 6,
    title: "Vite — tez build tool",
    body: "Vite Create React App dan 10-100x tez. Hot Module Replacement (HMR) bilan o'zgarishlar darhol ko'rinadi.",
  },
];

const useBlogStore = create((set) => ({
  posts: INITIAL_POSTS,
  loading: false,
  error: null,
  editingPost: null,
  modalPost: null,

  setEditingPost: (post) => set({ editingPost: post }),
  setModalPost: (post) => set({ modalPost: post }),
  clearModal: () => set({ modalPost: null }),
  clearError: () => set({ error: null }),

  fetchPosts: () => {
    set({ loading: true, error: null });
    setTimeout(() => {
      set({ loading: false });
    }, 600);
  },

  addPost: (newPost) => {
    set({ loading: true, error: null });
    setTimeout(() => {
      const created = {
        id: Date.now(),
        title: newPost.title,
        body: newPost.body,
      };
      set((state) => ({
        posts: [created, ...state.posts],
        loading: false,
      }));
    }, 400);
  },

  updatePost: (id, updatedPost) => {
    set({ loading: true, error: null });
    setTimeout(() => {
      set((state) => ({
        posts: state.posts.map((p) =>
          p.id === id ? { ...p, ...updatedPost } : p
        ),
        editingPost: null,
        loading: false,
      }));
    }, 400);
  },

  deletePost: (id) => {
    set((state) => ({
      posts: state.posts.filter((p) => p.id !== id),
    }));
  },
}));

export default useBlogStore;
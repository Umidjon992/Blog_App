import { useEffect } from "react";
import useBlogStore from "../store/useBlogStore";

export default function PostModal() {
  const { modalPost, clearModal } = useBlogStore();

  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") clearModal(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [clearModal]);

  if (!modalPost) return null;

  return (
    <div
      onClick={clearModal}
      className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6 flex flex-col gap-4"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
              #{modalPost.id}
            </span>
            <h2 className="mt-2 text-lg font-semibold text-gray-800 capitalize leading-snug">
              {modalPost.title}
            </h2>
          </div>
          <button
            onClick={clearModal}
            className="text-gray-400 hover:text-gray-600 text-xl leading-none mt-1"
          >
            ✕
          </button>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed">
          {modalPost.body}
        </p>

        <div className="flex justify-end pt-2 border-t border-gray-100">
          <button
            onClick={clearModal}
            className="px-5 py-2 text-sm font-medium bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
          >
            Yopish
          </button>
        </div>
      </div>
    </div>
  );
}
import useBlogStore from "../store/useBlogStore";

export default function PostCard({ post }) {
  const { deletePost, setEditingPost, setModalPost } = useBlogStore();

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col gap-3 hover:border-blue-300 transition-colors">
      <div>
        <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
          #{post.id}
        </span>
      </div>

      <h3 className="text-gray-800 font-semibold text-base leading-snug line-clamp-2 capitalize">
        {post.title}
      </h3>

      <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
        {post.body}
      </p>

      <div className="flex items-center gap-2 pt-1 border-t border-gray-100 mt-auto">
        <button
          onClick={() => setModalPost(post)}
          className="flex-1 text-sm py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition"
        >
          Ko'rish
        </button>
        <button
          onClick={() => setEditingPost(post)}
          className="flex-1 text-sm py-1.5 rounded-lg border border-blue-200 text-blue-600 hover:bg-blue-50 transition"
        >
          Tahrirlash
        </button>
        <button
          onClick={() => deletePost(post.id)}
          className="flex-1 text-sm py-1.5 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition"
        >
          O'chirish
        </button>
      </div>
    </div>
  );
}
import { useEffect } from "react";
import useBlogStore from "../store/useBlogStore";
import PostCard from "../components/PostCard";
import PostForm from "../components/PostForm";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Home() {
  const { posts, loading, error, fetchPosts, clearError } = useBlogStore();

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">

      {/* Error banner */}
      {error && (
        <div className="mb-6 flex items-center justify-between bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          <div className="flex items-center gap-2 text-red-600 text-sm">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
          <button onClick={clearError} className="text-red-400 hover:text-red-600 text-lg leading-none">✕</button>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">

        {/* Sidebar — form */}
        <aside className="lg:w-80 shrink-0">
          <div className="lg:sticky lg:top-20">
            <PostForm />
            <div className="mt-4 bg-white border border-gray-200 rounded-xl p-4">
              <p className="text-xs text-gray-500 font-medium mb-2">Statistika</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Jami postlar</span>
                <span className="text-sm font-semibold text-blue-600">{posts.length}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Posts grid */}
        <main className="flex-1">
          <div className="flex items-center justify-between mb-5">
            <h1 className="text-lg font-semibold text-gray-800">Barcha postlar</h1>
            <button
              onClick={fetchPosts}
              disabled={loading}
              className="text-sm text-blue-600 hover:underline disabled:opacity-50"
            >
              🔄 Yangilash
            </button>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : posts.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-4xl mb-3">📭</p>
              <p className="text-sm">Hech qanday post yo'q</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
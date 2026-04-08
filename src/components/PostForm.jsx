import { useState, useEffect } from "react";
import useBlogStore from "../store/useBlogStore";

export default function PostForm() {
  const { addPost, updatePost, editingPost, setEditingPost } = useBlogStore();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title);
      setBody(editingPost.body);
      setErrors({});
    } else {
      setTitle("");
      setBody("");
    }
  }, [editingPost]);

  const validate = () => {
    const e = {};
    if (!title.trim()) e.title = "Sarlavha majburiy";
    if (!body.trim()) e.body = "Matn majburiy";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const payload = { title: title.trim(), body: body.trim(), userId: 1 };
    if (editingPost) {
      updatePost(editingPost.id, payload);
    } else {
      addPost(payload);
    }
    setTitle("");
    setBody("");
    setErrors({});
  };

  const handleCancel = () => {
    setEditingPost(null);
    setTitle("");
    setBody("");
    setErrors({});
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-base font-semibold text-gray-800 mb-4">
        {editingPost ? "✏️ Postni tahrirlash" : "📝 Yangi post"}
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sarlavha
          </label>
          <input
            value={title}
            onChange={(e) => { setTitle(e.target.value); setErrors((p) => ({ ...p, title: "" })); }}
            placeholder="Post sarlavhasi..."
            className={`w-full px-3 py-2 text-sm border rounded-lg outline-none transition focus:ring-2 focus:ring-blue-200 ${
              errors.title ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-blue-400"
            }`}
          />
          {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Matn
          </label>
          <textarea
            value={body}
            onChange={(e) => { setBody(e.target.value); setErrors((p) => ({ ...p, body: "" })); }}
            placeholder="Post matni..."
            rows={4}
            className={`w-full px-3 py-2 text-sm border rounded-lg outline-none transition resize-none focus:ring-2 focus:ring-blue-200 ${
              errors.body ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-blue-400"
            }`}
          />
          {errors.body && <p className="text-red-500 text-xs mt-1">{errors.body}</p>}
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white text-sm font-medium py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {editingPost ? "Saqlash" : "Qo'shish"}
          </button>
          {editingPost && (
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 border border-gray-200 text-gray-600 text-sm font-medium py-2 rounded-lg hover:bg-gray-50 transition"
            >
              Bekor qilish
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
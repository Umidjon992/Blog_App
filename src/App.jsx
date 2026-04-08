import Navbar from "./components/Navbar";
import PostModal from "./components/PostModal";
import Home from "./pages/Home";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Home />
      <PostModal />
    </div>
  );
}
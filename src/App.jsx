// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Search from "./pages/Search";
import Profile from "./components/Profile/Profile";
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";
import CreatePost from "./components/Post/CreatePost"; // Import CreatePost component
import ShowPost from "./components/Post/ShowPost"; // ✅ Import ShowPost
import Following from './components/Following';

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/search" element={<Search />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/create-post" element={<CreatePost />} /> {/* Update the route to /create-post */}
          <Route path="/show-posts" element={<ShowPost />} />
          <Route path="/following" element={<Following />} />
          

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;




// src/components/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '../services/firebase';

const Navbar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/explore">Explore</Link>
      <Link to="/search">Search</Link>
      <Link to="/show-posts">Show Posts</Link> {/* ✅ NEW LINK */}
      <Link to="/following">Following</Link>
      {user ? (
        <>
          <Link to={`/profile/${user.uid}`}>Profile</Link>
          <Link to="/create-post">Create Post</Link>
          <button onClick={() => { signOut(auth); navigate('/login'); }}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </>
      )}
    </nav>
  );
};

export default Navbar;




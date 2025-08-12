import { useEffect, useState } from 'react';


const ShowPost = () => {
  const [posts, setPosts] = useState([]);
  const [liked, setLiked] = useState({});
  const [saved, setSaved] = useState({});
  const [modalPost, setModalPost] = useState(null);

  // Load saved posts from localStorage on mount
  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem('savedPosts')) || {};
    setSaved(savedPosts);

    const fetchPosts = async () => {
      const postRes = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await postRes.json();
      setPosts(data.slice(0, 10)); // Limit to 10 posts for demo
    };
    fetchPosts();
  }, []);

  // Update localStorage when saved posts change
  useEffect(() => {
    localStorage.setItem('savedPosts', JSON.stringify(saved));
  }, [saved]);

  const toggleLike = (id) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSave = (id) => {
    setSaved((prev) => {
      const newSaved = { ...prev, [id]: !prev[id] };
      return newSaved;
    });
  };

  return (
    <div>
      <h2 style={{ textAlign: 'center' }}>All Posts</h2>

      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: '1px solid #ccc',
            marginBottom: '1rem',
            padding: '1rem',
            borderRadius: '8px',
            maxWidth: '600px',
            margin: '1rem auto',
            position: 'relative',
          }}
        >
          <img
            src={`https://picsum.photos/seed/${post.id}/600/300`}
            alt="Post"
            style={{
              width: '100%',
              borderRadius: '8px',
              marginBottom: '0.5rem',
              cursor: 'pointer',
            }}
            onClick={() => setModalPost(post)}
          />

          <h4>{post.title}</h4>
          <p>{post.body.slice(0, 100)}...</p>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <button
              className={`like-btn ${liked[post.id] ? 'liked' : ''}`}
              onClick={() => toggleLike(post.id)}
            >
              {liked[post.id] ? '❤️ Liked' : '🤍 Like'}
            </button>
            <button
              onClick={() => toggleSave(post.id)}
              style={{
                padding: '0.5rem 1.2rem',
                border: 'none',
                backgroundColor: saved[post.id] ? '#28a745' : '#ccc',
                color: 'white',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              {saved[post.id] ? '✅ Saved' : '💾 Save'}
            </button>
          </div>
        </div>
      ))}

      {/* Modal */}
      {modalPost && (
        <div
          onClick={() => setModalPost(null)}
          className="modal-overlay"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="modal-content"
          >
            <img
              src={`https://picsum.photos/seed/${modalPost.id}/600/300`}
              alt="Post"
              className="modal-image"
            />
            <h3>{modalPost.title}</h3>
            <p>{modalPost.body}</p>
            <button
              onClick={() => setModalPost(null)}
              className="modal-close-btn"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShowPost;



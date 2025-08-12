import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Search = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [followed, setFollowed] = useState({}); // store follow status

  useEffect(() => {
    // Load followed users from localStorage when the component mounts
    const followedFromStorage = JSON.parse(localStorage.getItem('followedUsers')) || {};
    setFollowed(followedFromStorage);

    const fetchUsers = async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      const data = await res.json();

      const usersWithStats = data.map((user) => ({
        ...user,
        followers: Math.floor(Math.random() * 1000),
        following: Math.floor(Math.random() * 500),
      }));

      setUsers(usersWithStats);
    };

    fetchUsers();
  }, []);

  const toggleFollow = (id) => {
    const updatedFollowed = {
      ...followed,
      [id]: !followed[id],
    };
    setFollowed(updatedFollowed);
    
    // Save the updated followed users in localStorage
    localStorage.setItem('followedUsers', JSON.stringify(updatedFollowed));
  };

  const filtered = users.filter((u) =>
    u.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="search-page">
      <input
        placeholder="Search user..."
        onChange={(e) => setSearch(e.target.value)}
      />
      {filtered.map((u) => (
        <div key={u.id} style={{ marginBottom: '1.5rem' }}>
          <Link to={`/profile/${u.id}`} style={{ fontWeight: 'bold', display: 'block' }}>
            {u.username}
          </Link>
          <small>Followers: {u.followers} | Following: {u.following}</small>
          <br />
          <button
            onClick={() => toggleFollow(u.id)}
            style={{
              marginTop: '0.5rem',
              padding: '6px 12px',
              borderRadius: '5px',
              backgroundColor: followed[u.id] ? '#ccc' : '#007bff',
              color: followed[u.id] ? '#333' : 'white',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            {followed[u.id] ? 'Unfollow' : 'Follow'}
          </button>
        </div>
      ))}
    </div>
  );
};

export default Search;


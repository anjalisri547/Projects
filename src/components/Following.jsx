import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Following = () => {
  const [followedUsers, setFollowedUsers] = useState([]);

  useEffect(() => {
    // Get followed users from localStorage
    const followedFromStorage = JSON.parse(localStorage.getItem('followedUsers')) || {};
    const followedList = Object.keys(followedFromStorage).filter(id => followedFromStorage[id]);
    
    // Fetch user details to display them
    const fetchFollowedUsers = async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      const data = await res.json();
      
      // Filter followed users
      const followed = data.filter(user => followedList.includes(user.id.toString()));
      setFollowedUsers(followed);
    };

    fetchFollowedUsers();
  }, []);

  return (
    <div>
      <h2>Your Following List</h2>
      {followedUsers.length === 0 ? (
        <p>You are not following anyone.</p>
      ) : (
        followedUsers.map(user => (
          <div key={user.id} style={{ marginBottom: '1.5rem' }}>
            <Link to={`/profile/${user.id}`} style={{ fontWeight: 'bold', display: 'block' }}>
              {user.username}
            </Link>
            <small>Followers: {user.followers} | Following: {user.following}</small>
          </div>
        ))
      )}
    </div>
  );
};

export default Following;

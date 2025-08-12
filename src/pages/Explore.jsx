import { useEffect, useState } from 'react';

const Explore = () => {
  const [gifs, setGifs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('trending');

  const fetchGifs = async () => {
    try {
      const res = await fetch(
        `https://api.giphy.com/v1/gifs/search?api_key=dc6zaTOxFJmzC&q=${searchQuery}&limit=9`
      );
      const data = await res.json();
      setGifs(data.data);
    } catch (error) {
      console.error('Error fetching from Giphy:', error);
    }
  };

  useEffect(() => {
    fetchGifs();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchGifs();
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ marginBottom: '1rem' }}>Explore GIFs</h2>

      <form onSubmit={handleSearch} style={{ marginBottom: '2rem' }}>
        <input
          type="text"
          placeholder="Search GIFs..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            border: '1px solid #ccc',
            width: '250px',
            marginRight: '10px',
          }}
        />
        <button
          type="submit"
          style={{
            padding: '0.5rem 1.2rem',
            border: 'none',
            backgroundColor: '#007bff',
            color: 'white',
            borderRadius: '6px',
            cursor: 'pointer',
          }}
        >
          Search
        </button>
      </form>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
        }}
      >
        {gifs.map((gif) => (
          <div key={gif.id}>
            <img
              src={gif.images.fixed_height.url}
              alt={gif.title}
              style={{
                width: '100%',
                height: 'auto',
                borderRadius: '8px',
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;


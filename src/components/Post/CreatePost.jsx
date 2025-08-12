import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { v4 as uuidv4 } from 'uuid';

const CreatePost = () => {
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState(null);
  const { user } = useAuth();

  const handleUpload = async () => {
    // Generate a fake URL for the image (you can replace it with an actual image URL from an image hosting service)
    const imageURL = `https://via.placeholder.com/600x400.png?text=${uuidv4()}`;

    // Create a new post object to send to the API
    const postData = {
      title: caption,
      body: caption, // For demonstration purposes, using the caption as the body.
      userId: user.uid,  // Assuming `user.uid` exists and identifies the user.
      imageURL,          // The generated image URL (placeholder)
    };

    // Post the data to the API
    const postRes = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(postData),
    });

    // Await response from the API
    const post = await postRes.json();

    // Log the new post created
    console.log('Post created:', post);

    // Reset inputs
    setCaption('');
    setImage(null);
  };

  return (
    <div>
      <input
        type="file"
        onChange={(e) => setImage(e.target.files[0])}
      />
      <input
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        placeholder="Write a caption..."
      />
      <button onClick={handleUpload}>Post</button>
    </div>
  );
};

export default CreatePost;


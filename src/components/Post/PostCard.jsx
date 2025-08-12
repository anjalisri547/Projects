import { useState } from 'react';
import { doc, updateDoc, arrayUnion } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useAuth } from '../../context/AuthContext';

const PostCard = ({ post, postId }) => {
  const { user } = useAuth();
  const [likeCount, setLikeCount] = useState(post.likes.length);

  const likePost = async () => {
    await updateDoc(doc(db, 'posts', postId), {
      likes: arrayUnion(user.uid)
    });
    setLikeCount(likeCount + 1);
  };

  return (
    <div>
      <p><strong>{post.username}</strong></p>
      <img src={post.imageURL} alt="post" width="300" />
      <p>{post.caption}</p>
      <button onClick={likePost}>❤️ {likeCount}</button>
    </div>
  );
};

export default PostCard;

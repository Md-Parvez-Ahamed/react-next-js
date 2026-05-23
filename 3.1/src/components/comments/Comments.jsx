import { useEffect, useState } from "react";
import { fetchComments } from "../../utils/fetchComments";

const Comments = ({ postId }) => {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    let ignore = false;

    async function startFeteching() {
      const json = await fetchComments(postId);
      if (!ignore) {
        setComments(json);
      }
    }

    startFeteching(); //asynchoronus call

    return () => {
      ignore = true;
    };
  }, [postId]);

  console.log(comments, "hi");
  return (
    <div>
      <ul>
        {comments.map((comment) => (
          <li key={comment.id}>{comment.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default Comments;

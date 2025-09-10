import React, { useEffect, useState } from "react";
import type { PostInterface } from "../interfaces/Post.interface";

const FetchUseeffectDetail = ({ userId }: { userId: number }) => {
  const [post, setPost] = useState<PostInterface[]>([]); //data
  const [loading, setLoading] = useState<boolean>(false); // keadaan loading
  const [error, setError] = useState<Error | null | unknown>(null); // error

  useEffect(() => {
    // call API
    const fetchUserData = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
        );
        if (!response.ok) throw new Error("Error!");
        const data = await response.json();
        setPost(data);
      } catch (error: Error | unknown) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [userId]);

  if (error) return <>{error}</>;

  if (loading) return <>loading...</>;

  return (
    <div>
      {post.map((post) => (
        <div key={post.id}>
          <h1 className="text-2xl">{post.title}</h1>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
};

export default FetchUseeffectDetail;

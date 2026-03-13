import React, { useEffect } from "react";
import "../style/feed.scss";
import Post from "../component/Post";
import usePost from "../hook/usePost";
const Feed = () => {
  const { Feed, HandleGetFeed, loading } = usePost();

  useEffect(() => {
    HandleGetFeed();
  }, []);

  console.log(Feed)
  if (loading || !Feed?.length) {
    return (
      <>
        <h1>Feed IS loading please Wait 😊</h1>
      </>
    );
  }

  return (
    <div className="main">
      <div className="posts">
          {
            Feed.map((data)=>{
              return(
                <Post user={data.user} post={data} ></Post>
              )
            })
          }
        </div>
    </div>
  );
};

export default Feed;

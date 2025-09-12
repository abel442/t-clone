    import React, { useState } from "react";
    import './Feed.css';
    import TweetBox from './TweetBox';
     import Post from './Post';
    function Feed() {

      const[posts, setposts]= useState([]); 
        return (
            <div className="feed">
                <h2 className="feed__h2">Home1</h2>

               {/* tweetbox */}
                  <TweetBox />
                  <Post     
                    displayName={"abel girma"}
                    username={"@abelgirma"}
                    verified={true}
                    text={"This is a tweet"}
                    video={"https://via.placeholder.com/150"}
                    avatar={"https://via.placeholder.com/50"}
                  />
                    <Post />
                      <Post />
                        <Post />
                          <Post />
                            <Post />
                              <Post />
                              
                 
                {/* Feed content goes here */}
            </div>
        );
    }
    export default Feed;   
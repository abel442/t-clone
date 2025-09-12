
import React from "react";
import'./TweetBox.css';
import { Button,input } from "@mui/material";
function TweetBox() {
    return(

        <div className="tweetBox">
           <form>
             <div className="tweetBox__input">

   
               <input type="text" placeholder="What's happening?"  />
                {/* <input type="text" placeholder="Image URL (optional)" />  */}
            <input className='tweetBox__imageInput' type="text" placeholder="Image URL (optional)" />
            </div>
              <Button className="tweetBox__button" type="submit">Tweet</Button>
           </form>

          {/* <input className='tweetBox__imageInput' type="text" placeholder="Image URL (optional)" /> */}
        </div>
    )
}
export default TweetBox;    
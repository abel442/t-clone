   import React from "react";
  import './widgets.js';
  import SearchIcon from '@mui/icons-material/Search';
  import {
    TwitterTimelineEmbed,
    TwitterShareButton,
    TwitterFollowButton,
    TwitterTweetEmbed,
  } from "react-twitter-embed";

   function Widgets() {
    return(

        <div className="widgets">
            <div className="widgets__input">
                <SearchIcon className='widgets__searchicon' />
                <input placeholder="Search Twitterr" type="text" />
               {/* <h2 className="widgets__h2">Widgets</h2> */}
            </div>
            <div className="widgets__widgetContainer">
                <h2 className="widgets__h2">What's happening  </h2>
                 <TwitterTweetEmbed tweetId={"858551177860055040"}/>

                   <TwitterTimelineEmbed
                    sourceType="profile"
                    screenName="cleverqazi"
                    options={{ height: 400 }}
                /> 
                {/* twitter share button */}
                <TwitterShareButton
                    url={"https://facebook.com/cleverprogramer"}
                    options={{ text: "#reactjs is awesome", via: "cleverqazi" }}
                />
    
            </div>
        </div>
    );
}
export default Widgets;


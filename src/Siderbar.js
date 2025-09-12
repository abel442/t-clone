import React from "react";

import './sidebar.css'
import TwitterIcon from '@mui/icons-material/Twitter';
import SidebarOption from "./SidebarOption";
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Explore';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MailIcon from '@mui/icons-material/Mail';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import { MoreHoriz, PermIdentity  } from "@mui/icons-material";
import ChecklistIcon from '@mui/icons-material/Checklist';
import Button from '@mui/material/Button';
function Sidebar() {
    return(

     <div className="sidebar">
{/*    
       <h1> hey clever programmers  
          lets build twitter clone </h1>  */}
 <TwitterIcon   className="sidebar__twitterIcon" />
    <SidebarOption text="Home" Icon={HomeIcon} />
    <SidebarOption text="Explore" Icon={SearchIcon} />
    <SidebarOption text="Notifications" Icon={NotificationsIcon} />
    <SidebarOption text="Messages" Icon={MailIcon} />
    <SidebarOption text="Bookmarks" Icon={BookmarkIcon} />
    {/* <SidebarOption text="Lists" Icon={ListAltIcon} /> */}
    <SidebarOption text="Lists" Icon={ChecklistIcon} />
    <SidebarOption text="Profile" Icon={PermIdentity} />
    <SidebarOption text="More" Icon={MoreHoriz} />

 {/* button-> tweet */}
 <Button variant="outlined" className="Sidebar__tweet" fullWidth>Tweet</Button>
</div>
    )
}
export default Sidebar;
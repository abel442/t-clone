   import React from "react";
   import "./SidebarOption.css";
//   import "./SidebarOption.js";

   function SidebarOption({ Icon,text}){
   return(
    <div className="SidebarOption">


         <Icon/>
          <h2>{text}</h2>
       
    </div>
);

   }
   export default SidebarOption; 
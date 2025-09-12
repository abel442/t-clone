import React from 'react';
import './App.css';
import Feed from './Feed';
import Sidebar from './Siderbar';
import Widgets from './widgets';
  // const App = () => {
function App() {
  return (
    <div className="app">
   
    {/* Sidebar */}
      <Sidebar/>
    {/* feed */}
       <Feed/>
       {/* widgets */}     

         <Widgets/> 

    </div>
  );
}

export default App;


import React from "react"; 
import "../styles.css";  
const Home = () => { 
return ( 
<> 
<div id="header"> 
<h1> Welcome to Home Page</h1> 
<div 
style={{ 
width: 100, 
height: 70, 
background: "aquagreen", 
}} 
/> 
</div> 
<div> 
<button>Next</button> 
<button>Prev</button> 
</div> 
</> 
); 
}; 
export default Home;
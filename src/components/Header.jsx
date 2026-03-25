import { Link } from "react-router-dom"; 
const Header = () => { 
return ( 
<header id="header"> 
<div className="logo"> 
<img src="/logo.png" height={40} width={40} alt="Logo" /> 
<span className="logotext">Job Portal</span> 
</div> 
<nav> 
<Link to="/">Home</Link> 
<Link to="/about">About</Link> 
</nav> 
</header> 
); 
}; 
export default Header;
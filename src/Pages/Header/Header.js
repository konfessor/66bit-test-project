import { Link } from "react-router-dom"
import logo from "../img/logo-66bit.svg";
import sun from "../img/sun.svg";
import moon from "../img/moon.svg";
import "./Header.css"

const Header = () => {
    return(
      <header className="main-header">
      <div className="logo">
          <Link to="/"><img src={logo} alt="logo-66bit" className="logo-img" /></Link>
      </div>
      <div className="right-part">
        <div className="contacts">
            <h4 className="phone-number">+7 343 290 84 76</h4>
            <h4 className="e-mail">info@66bit.ru</h4>
        </div>
        <button className="theme-button"><img src={sun} alt="theme" className="theme-button-img "/></button>  
      </div>
  </header>)
  }

  export {Header}
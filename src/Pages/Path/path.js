import "./path.css"
import arrow_right from "../img/arrow-right.svg"

const Path = () => {
    return(
      <div className="main-path">
        <h4>Главная</h4>
        <img scr={arrow_right} alt="arrow-right" className="arrow-right"/>
        <h4>Список сотрудников</h4>
      </div>)
  }

  export {Path} 
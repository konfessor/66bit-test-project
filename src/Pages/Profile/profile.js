import "./profile.css"
import profile_photo from "../img/profile-photo.svg"
import line from "../img/line.svg"
import arrow_right from "../img/arrow-right.svg"
import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"

const Profile = () => {
    const {id} = useParams();
    const [employee, setEmployees] = useState(null);

    useEffect(() => {
        fetch(`https://frontend-test-api.stk8s.66bit.ru/api/Employee/${id}`)
            .then(data => data.json())
            .then(data => setEmployees(data));
    }, [id])

    return(
      <div className="main-profile">
        <div className="main-path">
            <h4>Главная</h4>
            <img src={arrow_right} alt="arrow-right" className="arrow-right"/>
            <h4>Список сотрудников</h4>
            <img src={arrow_right} alt="arrow-right" className="arrow-right"/>
            <h4>Дмитриев Игорь Степанович</h4>
        </div>
        <div className="profile-content-container">
            <div className="profile-header">
                <div className="profile-photo-container">
                    <img src={profile_photo} alt="profile-photo" className="profile-photo-container"/>
                </div>
                <div className="profile-header-data">
                    <div className="profile-name-and-profession">
                        <h1 className="profile-name">
                            {employee}
                        </h1>
                        <h3 className="profile-profession">
                            Дизайнер
                        </h3>
                    </div>
                    <div className="profile-competencies">
                        <div className="profile-competency">
                            <h5>Figma</h5>
                        </div>
                        <div className="profile-competency">
                            <h5>Tilda</h5>
                        </div>
                        <div className="profile-competency">
                            <h5>Adobe Illustrator</h5>
                        </div>
                    </div>
                </div>
            </div>
            <img src={line} alt="line" className="profile-line"/>
            <div className="profile-data">
                <div className="profile-data-title">
                    <h2>Основная информация</h2>
                </div>
                <div className="profile-data-body">
                    <div className="profile-phone-container">
                        <h3 className="profile-phone-title">Контактный телефон:</h3>
                        <h4 className="profile-phone-data">+7 934 349-43-23</h4>
                    </div>
                    <div className="profile-birth-date-container">
                        <h3 className="profile-birth-date-title">Дата рождения:</h3>
                        <h4 className="profile-birth-date-data">23.09.2000</h4>
                    </div>
                    <div className="profile-device-date-container">
                        <h3 className="profile-device-date-title">Дата устройства:</h3>
                        <h4 className="profile-device-date-data">18.01.2019</h4>
                    </div>
                </div>
            </div>
        </div>
      </div>)
  }

  export {Profile} 
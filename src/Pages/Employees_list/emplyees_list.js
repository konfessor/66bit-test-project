import "./emplyees_list.css"
import arrow_down from "../img/arrow-down.svg"
import cancel from "../img/cancel.svg"
import line from "../img/line.svg"
import arrow_right from "../img/arrow-right.svg"
import { useEffect, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"

const Employees = () => {

    const [employees, setEmployees] = useState([]);
    const [searchParams, setSearchParams] = useSearchParams();

    const employeeQuery = searchParams.get('employees') || ''

    useEffect(() => {
        fetch(`https://frontend-test-api.stk8s.66bit.ru/api/Employee`)
            .then(data => data.json())
            .then(data => setEmployees(data));
    },[])

    const handleSubmit = (e) => {
        e.preventDefault();
        const input = document.getElementById("name");
        const query = input.value;
        setSearchParams({employees: query});
    };

    const handleOpenProfile = (e) => {
        e.preventDefault();
        console.log(employees.filter(employee => employee.id === 95)[0].name);
    }

    return( 
      <div className="main-emplyees-list">
        <div className="main-path">
        <h4>Главная</h4>
        <img src={arrow_right} alt="arrow-right" className="arrow-right"/>
        <h4>Список сотрудников</h4>
      </div> 
        <div className="employees-list-header">
            <div className="filters-and-search">
                <div className="filters">
                    <h1>Список сотрудников</h1>
                    <div className="filters-choise">
                        <div className="filter-container">
                            <h3>Должность</h3>
                            <button className="arrow-down-button">
                                <img src={arrow_down} alt="arrow down" className="arrow-down"/>
                            </button>
                        </div>
                        <div className="filter-container">
                            <h3>Пол</h3>
                            <button className="arrow-down-button">
                                <img src={arrow_down} alt="arrow down" className="arrow-down"/>
                            </button>
                        </div>
                        <div className="filter-container">
                            <h3>Стек технологий</h3>
                            <button className="arrow-down-button">
                                <img src={arrow_down} alt="arrow down" className="arrow-down"/>
                            </button>
                        </div>
                    </div>
                </div>
                <div className="search">
                    <form className="search-form" autoComplete="off" action='/'>
                        <input className="search-input" type="search" name="search" id="name" placeholder="Поиск"/>
                    </form>
                </div>
            </div>
            <div className="employees-list-header-bottom">
                <div className="chosen-filters-and-search-button">
                    <div className="chosen-filters-container">
                        <h3>Выбранные фильтры:</h3>
                        <div className="chosen-filters">
                            <div className="chosen-filter">
                                <button className="cancel-button">
                                    <img src={cancel} alt="cancel" className="cancel"/>
                                </button>
                                <h5>fullstack</h5>
                            </div>
                            <div className="chosen-filter">
                                <button className="cancel-button">
                                    <img src={cancel} alt="cancel" className="cancel"/>
                                </button>
                                <h5>женщина</h5>
                            </div>
                        </div>
                    </div>
                    <button className="search-button" onClick={handleSubmit}><h5>Найти</h5></button>
                </div>
            </div>
        </div>

        <div className="employees-list-content">
            <div className="employees-table-header">
                <h3 className="employees-table-header-name">ФИО</h3>
                <div className="employees-table-header-second">
                    <h3 className="employees-table-header-position">Должность</h3>
                    <div className="employees-table-header-third">
                        <h3 className="employees-table-header-phone">Телефон</h3>
                        <h3 className="employees-table-header-birthdate">Дата рождения</h3>
                    </div>
                </div>
            </div>
            <div className="employees-list">
                {employees.filter(
                    employee => employee.name.toLowerCase().includes(employeeQuery.toLowerCase())
                ).map(employee => 
                <div className="employee-element-container">
                    <Link to="profile" key={employee.id} className="employee-element-link">
                        <div className="employee-element">
                            <div className="employee-name">
                                <h3 id="name">{employee.name}</h3>
                            </div>
                            <div className="employee-data">
                                <h3 id="position">{employee.position}</h3>
                                <div className="employee-data-second">
                                    <h3 id="phone">{employee.phone}</h3>
                                    <h3 id="birthdate">{employee.birthdate}</h3>
                                </div>
                            </div>
                        </div>
                    </Link>
                    <img src={line} alt="line" className="line"/>
                </div>
                )}
                
            </div>
        </div>
      </div>)
  }

  export {Employees}
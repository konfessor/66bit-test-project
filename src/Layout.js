import { Outlet } from "react-router-dom" 
import { Header } from "./Pages/Header/Header.js"

const Layout = () => {
    return(
        <>
        <Header />
        <Outlet />
        </>
    )
}

export {Layout}
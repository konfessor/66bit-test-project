import { Routes, Route } from "react-router-dom";
import { Layout } from "./Layout";
import { Employees } from "./Pages/Employees_list/emplyees_list.js"
import { Profile } from "./Pages/Profile/profile.js"

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Employees />}/>
          <Route path="profile" element={<Profile/>}/>
        </Route>
      </Routes>
    </>
  );
}

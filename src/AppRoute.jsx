import { BrowserRouter, Route,Routes } from "react-router";
import Register from "./features/auth/pages/Register";
import Login from "./features/auth/pages/login";


function AppRoutes()
{
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<h1>Hello Akshat </h1>}></Route>
                <Route path="/login" element={<Login/>}/>
                <Route path="/register" element={<Register/>}/>
            </Routes>

        </BrowserRouter>
    )
}

export default AppRoutes

// to create with another way we can
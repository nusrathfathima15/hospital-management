import React from "react";
import { Routes, Route, BrowserRouter as Router } from "react-router-dom";
import Login from "./pages/Login";
import Layout from "./layout/Layout";
import Appointment from "./pages/Appointment";
import Patients from "./pages/Patients";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Login />} />

                <Route path="/layout" element={<Layout />}>
                    <Route index element={<Appointment />} />
                    <Route path="appointment" element={<Appointment />} />
                    <Route path="patients" element={<Patients />} />
                </Route>

            </Routes>
        </Router>
    );
}

export default App;
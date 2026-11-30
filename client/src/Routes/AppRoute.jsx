import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Register from '../Customer/Register'
import Login from '../Customer/Login'
import Home from '../Customer/Home'
import AdminHome from '../Admin/AdminHome'

const AppRoute = () => {
  return (
    <>
    <Routes>
        <Route path="/" element={<Register/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/home" element={<Home/>} />
        <Route path='/admin' element={<AdminHome/>} />
    </Routes>
    </>
  )
}

export default AppRoute
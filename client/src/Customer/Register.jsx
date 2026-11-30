
import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Register = () => {

  const navigate = useNavigate()

  const [registerData, setRegisterData] = useState({
    username: "",
    useremail: "",
    userphone: "",
    userpassword: ""
  })

  const handleChange = (e) => {
    setRegisterData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {

      const register = await axios.post(
        "http://localhost:5000/api/auth/register",
        registerData
      )

      alert(register.data.msg)

      setRegisterData({
        username: "",
        useremail: "",
        userphone: "",
        userpassword: ""
      })

      navigate('/login')

    } catch (error) {

      alert(error.response?.data?.msg || "Registration failed!")
      console.log(error.message)

    }
  }

  return (
    <>
      <div className="main flex flex-row h-160 flex-wrap justify-center items-center p-1 bg-white">

        <div className="card flex flex-col gap-5 p-10 rounded">

          <h1 className="text-blue-900">
            <b>Register with WrenchHub!</b>
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">

            <input
              type="text"
              name="username"
              value={registerData.username}
              onChange={handleChange}
              placeholder="Name"
              required
              className="p-2 bg-gray-100 rounded-2xl"
            />

            <input
              type="email"
              name="useremail"
              value={registerData.useremail}
              onChange={handleChange}
              placeholder="Email"
              required
              className="p-2 bg-gray-100 rounded-2xl"
            />

            <input
              type="tel"
              name="userphone"
              value={registerData.userphone}
              onChange={handleChange}
              placeholder="Phone"
              required
              className="p-2 bg-gray-100 rounded-2xl"
            />

            <input
              type="password"
              name="userpassword"
              value={registerData.userpassword}
              onChange={handleChange}
              placeholder="Password"
              required
              className="p-2 bg-gray-100 w-50 rounded-2xl"
            />

            <input
              type="submit"
              value="REGISTER"
              className="bg-blue-700 text-white p-2 rounded cursor-pointer"
            />

            <small>
              Already have an account?
              <Link to="/login" className="text-blue-950 ml-1">
                Login
              </Link>
            </small>

          </form>

        </div>

      </div>
    </>
  )
}

export default Register


import axios from 'axios'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {

  const navigate = useNavigate()

  const [registerData, setRegisterData] = useState({
    useremail: "",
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

      const login = await axios.post(
        "http://localhost:5000/api/auth/login",
        registerData
      )

      // Get token and role from backend
      const token = login.data.token
      const role = login.data.role

      // Check whether backend returned valid login data
      if (!token || !role) {
        alert("Invalid login response from server!")
        return
      }

      // Store authentication details
      localStorage.setItem("token", token)
      localStorage.setItem("role", role)

      alert(login.data.msg)

      // Redirect according to user role
      if (role === "admin") {
        navigate('/admin')
      }
      else if (role === "customer") {
        navigate('/home')
      }
      else {
        alert("Invalid user role!")
      }

      // Clear form
      setRegisterData({
        useremail: "",
        userpassword: ""
      })

    } catch (error) {

      alert(error.response?.data?.msg || "Login failed!")
      console.log(error.message)

    }
  }

  return (
    <>
      <div className="main flex flex-row h-160 flex-wrap justify-center items-center p-1 bg-white">

        <div className="card flex flex-col gap-5 p-10 rounded">

          <h1 className="text-blue-900">
            <b>Login to WrenchHub!</b>
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">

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
              value="LOGIN"
              className="bg-blue-700 text-white p-2 rounded cursor-pointer"
            />

            <small>
              Don't have an account?
              <Link to="/" className="text-blue-950 ml-1">
                Register
              </Link>
            </small>

          </form>

        </div>

      </div>
    </>
  )
}

export default Login

import { Link, useNavigate } from "react-router-dom"
import React, { useState } from "react"
import axios from "axios"

const Signin = () => {
    let navigate = useNavigate()

    // declare the two states 
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    // 3 states for  posting data 
    const [loading, setLoading] = useState("")
    const [success, setSuccess] = useState("")
    const [error, setError] = useState("")

    // function to handle submit /
    const handlesubmit = async (e) => {
        e.preventDefault()
        setLoading("Please wait ...")

        // create empty digital envelope to store user inputs 
        const formdata = new FormData()
        // append formdata 
        formdata.append("email", email)
        formdata.append("password", password)
        try {
            const response = await axios.post("https://sethhiggs.alwaysdata.net/api/signin", formdata)
            setSuccess(response.data.message)
            setLoading("")
            // if login/sinin is successful we save user to local storage 
            // NB; Redirect user to the homepage 
            if (response.data.user) {
                // login success
                localStorage.setItem("user", JSON.stringify(response.data.user))
                //   redirect the user to homepage 
                navigate("/")
            } else {
                // login failed //
                setSuccess(response.data.message)
            }
        } catch (error) {
            setError(error.message)
            setLoading("")

        }
    }

    return (
        <div className="row mt-4 justify-content-center">
            <div className="col-md-6 p-4 card shadow">
                 <div class="logo-wrap">
              <img src="images/huehue98-laika-6951396_1920.jpg" alt="" width="160px" height="100px"/>
            </div>
            <h2>Bespoke Suits..</h2>
                <h1>Sign in</h1>
                {/* bind the variables */}
                <h4 className="text-warning">{loading}</h4>
                <h4 className="text-success">{success}</h4>
                <h4 className="text-danger">{error}</h4>


                <form action="" onSubmit={handlesubmit}>
                    <input type="email" placeholder="Email ✉️ " className="w-100" onChange={(e) => setEmail(e.target.value)} /> <br /><br />
                    <input type="password" placeholder="Password 🔒" className="w-100" onChange={(e) => setPassword(e.target.value)} /> <br /> <br />
                    <button type="submit" className="btn btn-primary w-100">Sign in</button><br /><br />
                    <p><b>Don't have an account?</b> <Link to="/signup">Sign up</Link></p>
                </form>

            </div>
        </div>
    )
}
export default Signin
import axios from "axios"
import React,{useState} from "react"
import { Link } from "react-router-dom"

const Signup = () => {

    // declare our states here /
    const [username , setUsername] = useState("")
    const [email , setEmail] = useState("")
    const [phone , setPhone ]= useState("")
    const [password , setPassword] = useState("")

    const [loading , setLoading] = useState("")
    const [success , setSuccess] = useState("")
    const [error , setError] = useState("")

    // function to handle submit //
    const handlesubmit = async (e) =>{
       e.preventDefault()
       setLoading("Please wait...")


      //  create empty digital envelope to store user inputs 
      const formdata = new FormData()
      // append/add 
      formdata.append("username" , username)
      formdata.append("email" , email)
      formdata.append("password" , password)
      formdata.append("phone" , phone)
      try {
        const response = await axios.post("https://sethhiggs.alwaysdata.net/api/signup" , formdata)
        setSuccess(response.data.message)
        setLoading("")
      } catch (error) {
        setError(error.message)
            setLoading("")

      }
      
    }

    return(

      <div className="row mt-4 justify-content-center">
        <div className="col-md-6 card shadow p-4">
            
            <div class="logo-wrap">
              <img src="images/huehue98-laika-6951396_1920.jpg" alt="" width="160px" height="100px"/>
            </div>
            <div class="login-card"></div>
            <h1 class="login-title">Bespoke Suits</h1>
            <h2>Sign up to bespoke suits...</h2>

            {/* bind the states  */}
            <h4 className="text-warning">{loading}</h4>
            <h4 className="text-success">{success}</h4>
            <h4 className="text-danger">{error}</h4>

            <form action="" onSubmit={handlesubmit} >
                <input type="text" className="form-control"  placeholder="Enter Username 🧑" onChange={(e) => setUsername(e.target.value)}/> <br />
                <input type="email" className="form-control" placeholder="Enter Email ✉️" onChange={(e) =>setEmail(e.target.value)} /> <br />
                <input type="password" className="form-control" placeholder="Enter your Password 🔒" onChange={(e)=>setPassword(e.target.value)}/><br />
                <input type="tel number" className="form-control" placeholder="Enter Phone ☎️" onChange={(e)=>setPhone(e.target.value)}/> <br />
                <button  type="submit" className="btn btn-primary w-100 ">Sign Up</button><br /><br />
                <p><b>Already have an account?</b> <Link to="/signin"> Signin </Link></p>
            </form>
 
        </div>
      </div>
    )
}
export default Signup
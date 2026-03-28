import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
const MpesaPayment = () => {

    const{singleproduct} = useLocation().state || {}
    const imagepath = "https://sethhiggs.alwaysdata.net/static/images/"

        const [phone , setPhone] = useState("")
        const[loading, setLoading] = useState("")
        const[success , setSuccess] = useState([])
        const[error, setError] = useState("")

        // function to make payment
    const handlesubmit = async (e) => {
        e.preventDefault()
        setLoading("Please wait...")
// crete empty digital envelope 
    const formdata = new FormData()
    formdata.append("phone" , phone)
    formdata.append("amount", singleproduct.product_cost)

    try {
        const response = await axios.post("https://sethhiggs.alwaysdata.net/api/mpesa_payment" , formdata)
        setSuccess(response.data.message)
        setLoading("")
    } catch (error) {
        setError("Something went wrong")
        setLoading("")
    }
    }

    return(
     <div className="row justify-content-center">
        <h1 className="text-success">Make payment - Lipa na Mpesa</h1>

        <div className="col-md-6 shadow p-4 ">
            <img src={imagepath + singleproduct.product_photo}alt=""style={{height:"300px", objectFit:"cover" , width:"100%"}} />
            
            <div className="card-body">
                <h1 className="text-white"> {singleproduct.product_name}</h1>
                <p className='text-white'>{singleproduct.product_description}</p>
                <b className="text-warning">Ksh{singleproduct.product_cost}</b><br />
                <h4 className="text-warning">{loading}</h4>
                <h4 className="text-success">{success}</h4>
                <h4 className="text-danger">{error}</h4>


        
                <form action="" onSubmit={handlesubmit}>
                    <input type="number" className="form-control" placeholder="Enter phone 254XXXXXXX" onChange={(e)=>setPhone(e.target.value)} /><br />
                    <button className="btn btn-success w-100" type="submit">Make Payment</button>
                </form>
            </div>

        </div>
     </div>
    )
}
export default MpesaPayment

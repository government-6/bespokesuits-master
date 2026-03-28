import axios from 'axios'
import React, {useState} from 'react'
const AddProduct = () => {
    

    // declare the states here 
    const [product_name , setProductname] = useState("")
    const [product_description , setProductdescription] = useState("")
    const [product_cost , setProductcost] = useState("")
    const [product_photo , setProductphoto] = useState("")

    // define 3 states for posting data 
    const [loading , setLoading] = useState("")
    const [success , setSuccess] = useState("")
    const [error , setError] = useState("")

    // function to handle submit 
    const handlesubmit = async (e) => {
        e.preventDefault()
        setLoading("Please wait....")

        const formdata = new FormData()
        // append/add 
        formdata.append("product_name" , product_name)
        formdata.append("product_description" , product_description)
        formdata.append("product_cost" , product_cost)
        formdata.append("product_photo", product_photo)

        try {
            const response = await axios.post("https://sethhiggs.alwaysdata.net/api//addproduct" , formdata)
            setSuccess(response.data.message)
            setLoading("")
        } catch (error) {
           setError(error.message)
            setLoading("")
 
        }
    }

    return(
        <div className="row justify-content-center mt-2" >
            <div className="col-md-8 card shadow p-4">
                <h1 className="text-info">Add Product 🕴🏼</h1>
                <h4 className="text-warning">{loading}</h4>
                <h4 className="text-success">{success}</h4>
                <h4 className="text-danger">{error}</h4>

                <form action="" onSubmit={handlesubmit} >
                    <input type="text" placeholder="Enter Product Name" className="form-control" onChange={(e) => setProductname(e.target.value)}/><br />
                    <textarea name="" id="" className="form-control" placeholder="Enter product description" onChange={(e) => setProductdescription(e.target.value)}></textarea><br />
                    <input type="number" className="form-control" placeholder="Enter product cost" onChange={(e) => setProductcost (e.target.value)} /><br />
                    <input type="file"  accept='image/*' className="form-control" placeholder="Choose photo" onChange={(e)=> setProductphoto (e.target.files[0])}/><br />
                    <button className="btn btn-primary w-100">Add Product</button>
                </form>

            </div>
            
        </div>
    )
}
export default AddProduct
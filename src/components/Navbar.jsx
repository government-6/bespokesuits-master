import React from 'react'

const Navbar = () => {
  return (
         <section class="row">
            <div class="col-md-12">
                {/* <!-- a nav with navbar content  --> */}
                <nav class="navbar navbar-expand-md bg-light">
                    

                    <img src="images/huehue98-laika-6951396_1920.jpg" alt="" width="50px"/>
                    
                    <p className=" text-success">Bespoke Suits</p>
                    <div class="collapse navbar-collapse" id="navbarcollapse">
                        <div class="navbar-nav">
                            <a href="/" class="nav-link">Home</a>
                            <a href="/addproducts" class="nav-link">Add Product</a>
                            <a href="/signin" class="nav-link">Sign in</a>
                            <a href="/signup" class="nav-link">Sign up</a>
                        </div>
                    </div>
                </nav>
            </div>
        </section>
  )
}

export default Navbar

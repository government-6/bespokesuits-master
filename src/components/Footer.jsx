import React from 'react'

const Footer = () => {
  return (
    <div>
             <section class="row bg-warning p-4">
            {/* <!-- child 1 --> */}
            <div class="col-md-4 text-center text-white">
                <h2>About Us</h2>
                <p>We are a brand focused on offering quality and durable appliances. Trust that a warranty is included
                    in most of our appliances.</p>
            </div>
            {/* <!-- chiold 2 --> */}
            <div class="col-md-4 text-center text-white">
                <h2>Contact Us</h2>
                <form action="">
                    <input type="email" name="" id="" placeholder="Enter Your E-mail" class="form-control"/><br/>
                    <textarea name="" id="" class="form-control" placeholder="Leave a comment"></textarea><br/>
                    <input type="submit" value="Send Message" class="btn btn-outline-danger"/>
                </form> <br/> <br/>
            </div>
            {/* <!-- child 3 --> */}
            <div class="col-md-4 text-center text-white">
                <h2>Stay connected</h2>
                <a href="https://facebook.com">
                    <img src="images/fb.png" alt="facebook oo"/>
                </a>

                <a href="https://instagram.com/">
                    <img src="images/in.png" alt="instagram"/>
                </a>
                <a href="https://x.com">
                    <img src="images/x.png" alt=""/>
                </a>
                <p>Reach us through our handles as indicated above.</p>


            </div>
        </section>
    </div>
  )
}

export default Footer
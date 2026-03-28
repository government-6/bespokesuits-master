import React from 'react'

const Carousel = () => {
  return (
     <section class="row">
            <div class="col-md-12">
                {/* <!-- a division containing carousel content  --> */}
                <div class="carousel slide"  id="mycarousel" data-bs-ride="carousel">
                    {/* <!-- a division containing images --> */}
                    <div class="carousel-inner">
                        {/* <!-- div with image 1 --> */}
                        <div class="carousel-item active">
                            <img src="images/geralt-businessman-4279253_1920.jpg" alt="slide 1" width="100%" height="350px"/>
                        </div>
                        {/* <!-- div with image 2 --> */}
                        <div class="carousel-item">
                            <img src="images/ruthson-zimmerman-Ws4wd-vJ9M0-unsplash.jpg" alt="slide 2" width="100%" height="350px"/>
                        </div>
                        {/* <!-- div with image 3 --> */}
                        <div class="carousel-item">
                            <img src="images/geralt-handshake-4229701_1920.jpg" alt="slide 3" width="100%" height="350px"/>
                        </div>
                        {/* <!-- div with image 4 --> */}
                        <div class="carousel-item">
                            <img src="images/alexander-naglestad-RFhq0SrrgEg-unsplash.jpg" alt="slide 4" width="100%" height="350px"/>
                        </div>
                    </div>
                    {/* <!-- previous control --> */}
                    <a href="#mycarousel" class="carousel-control-prev" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon bg-danger"></span>
                    </a>
                    {/* <!-- next conterol  --> */}
                    <a href="#mycarousel" class="carousel-control-next" data-bs-slide="next">
                        <span class="carousel-control-next-icon bg-danger"></span>
                    </a>
                </div>
            </div>
        </section>
  )
}

export default Carousel
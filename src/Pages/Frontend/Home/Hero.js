import { Button } from 'antd'
import React from 'react'

const Hero = () => {
    return (
        <>
            <div className='container-fluid heroPage'>
                <h1><span><b>M R</b></span> Architect</h1>
            </div>

            <div id="Project" className='main_box'>
                    <div className="row">
                        <div className="col mt-3">
                            <h3>Projact</h3>
                            <hr/>
                    <div className="row">
                        <div className="col-12 col-md-6 col-lg-3 position-reletive mb-4">
                            <p className="bg-dark text-white position-absolute px-2 py-2">Summer House</p>
                            <img src="https://www.w3schools.com/w3images/house5.jpg" alt="" className="img-fluid" />
                        </div>
                        <div className="col-12 col-md-6 col-lg-3 position-reletive mb-4">
                            <p className="bg-dark text-white position-absolute px-2 py-2">Brick House</p>
                            <img src="https://www.w3schools.com/w3images/house2.jpg" alt="" className="img-fluid" />
                        </div>
                        <div className="col-12 col-md-6 col-lg-3 position-reletive mb-4">
                            <p className="bg-dark text-white position-absolute px-2 py-2">Renovated</p>
                            <img src="https://www.w3schools.com/w3images/house3.jpg" alt="" className="img-fluid" />
                        </div>
                        <div className="col-12 col-md-6 col-lg-3 position-reletive mb-4">
                            <p className="bg-dark text-white position-absolute px-2 py-2">Barn Houses</p>
                            <img src="https://www.w3schools.com/w3images/house4.jpg" alt="" className="img-fluid" />
                        </div>
                        </div>
                        </div>

                    </div>


                    <div id="about" className='container-fluid'>
                        <div className="row">
                            <div className="col mt-5">
                                <h3>About</h3>
                                <hr />
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                                    labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
                                    laboris nisi ut aliquip ex ea commodo consequat. Excepteur sint occaecat cupidatat non
                                    proident, sunt in culpa qui officia deserunt mollit anim id est laborum consectetur
                                    adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                                    ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                                    consequat</p>
                            </div>
                        </div>

                        <div className="row mt-5">
                            <div className="col-12 col-md-6 col-lg-3 mb-4">
                                <img className="img-fluid w-100" src="https://www.w3schools.com/w3images/team2.jpg" alt="" />
                                <h4 className="pt-3">John Doe</h4>
                                <p className="text-secondary pt-3">CEO & Founder</p>
                                <p>Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                                <Button block color='primary' variant='solid'>Contact</Button >
                            </div>

                            <div className="col-12 col-md-6 col-lg-3 mb-4">
                                <img className="img-fluid w-100" src="https://www.w3schools.com/w3images/team1.jpg" alt="" />
                                <h4 className="pt-3">John Doe</h4>
                                <p className="text-secondary pt-3">Architect</p>
                                <p>Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                                <Button block color='primary' variant='solid'>Contact</Button >
                            </div>

                            <div className="col-12 col-md-6 col-lg-3 mb-4">
                                <img className="img-fluid w-100" src="https://www.w3schools.com/w3images/team3.jpg" alt="" />
                                <h4 className="pt-3">John Doe</h4>
                                <p className="text-secondary pt-3">Architect</p>
                                <p>Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                                <Button block color='primary' variant='solid'>Contact</Button >
                            </div>

                            <div className="col-12 col-md-6 col-lg-3 mb-4">
                                <img className="img-fluid w-100" src="https://www.w3schools.com/w3images/team4.jpg" alt="" />
                                <h4 className="pt-3">John Doe</h4>
                                <p className="text-secondary pt-3">Architect</p>
                                <p>Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                                <Button block color='primary' variant='solid'>Contact</Button >
                            </div>
                        </div>
                    </div>



                    <div id="blog" className='container-fluid'>
                        <div className="row">
                            <div className="col mt-5">
                                <h3>Blog</h3>
                                <hr />
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                                    labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
                                    laboris nisi ut aliquip ex ea commodo consequat. Excepteur sint occaecat cupidatat non
                                    proident</p>
                            </div>
                        </div>

                        <div className="row mt-5">
                            <div className="col-12 col-md-6 col-lg-3 mb-4">
                                <img className="img-fluid w-100" src="https://venngage-wordpress.s3.amazonaws.com/uploads/2020/10/Anatomy-of-the-Perfect-Blog-Post.png" alt="" />
                                <h4 className="pt-3">Blog Post Title</h4>
                                <p className="text-secondary pt-1">8/12/2025</p>
                                <p>Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                            </div>

                            <div className="col-12 col-md-6 col-lg-3 mb-4">
                                <img className="img-fluid w-100" src="https://www.outbrain.com/blog/wp-content/uploads/2024/06/how-to-write-your-first-blog-post-1024x576.png" alt="" />
                                <h4 className="pt-3">Blog Post Title</h4>
                                <p className="text-secondary pt-1">8/12/2025</p>
                                <p>Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                            </div>

                            <div className="col-12 col-md-6 col-lg-3 mb-4">
                                <img className="img-fluid w-100" src="https://venngage-wordpress.s3.amazonaws.com/uploads/2020/10/Anatomy-of-the-Perfect-Blog-Post.png" alt="" />
                                <h4 className="pt-3">Blog Post Title</h4>
                                <p className="text-secondary pt-1">8/12/2025</p>
                                <p>Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                           </div>

                            <div className="col-12 col-md-6 col-lg-3 mb-4">
                                <img className="img-fluid w-100" src="https://www.outbrain.com/blog/wp-content/uploads/2024/06/how-to-write-your-first-blog-post-1024x576.png" alt="" />
                                <h4 className="pt-3">Blog Post Title</h4>
                                <p className="text-secondary pt-1">8/12/2025</p>
                                <p>Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                            </div>
                        </div>
                    </div>



                    <div id="contact" className='container-fluid'>
                        <div className="row mt-5">
                            <div className="col">
                                <h3>Conatct</h3>
                                <hr />
                                <p>Lets get in touch and talk about your next project.</p>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col">
                                <input type="text" className="w-100 h-30 mt-2 form-control" placeholder="Name" />
                                <input type="email" className="w-100 mt-2 form-control" placeholder="Email" />
                                <input type="text" className="w-100 h-30 mt-2 form-control" placeholder="Subjact" />
                                <input type="text" className="w-100 h-30 mt-2 form-control" placeholder="Comments" />
                                <Button color='primary' variant='solid' className="mt-4">Send Message</Button>
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 mb-4 container-fluid">
                        <div className="row">
                            <div className="col">
                                <img className="img-fluid w-100 h-80" src="https://www.w3schools.com/w3images/map.jpg" alt="" />
                            </div>
                        </div>

                    </div>
                </div>
            </>
            )
}

            export default Hero
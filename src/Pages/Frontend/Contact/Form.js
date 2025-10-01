import { Button } from 'antd'
import React from 'react'

const Form = () => {
  return (
    <>
      <div className='container-fluid teamPage'>
        <h1 className='text'>Contact <span><b>us</b></span></h1>
      </div>
      <div className='main_box mt-5'>
        <div id="about">
          <div className="container my-5">
            <div className="row">
              <div className="col mt-5">
                <h3>Contact us</h3>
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

            <div id="contact">
              <div className="container">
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
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Form
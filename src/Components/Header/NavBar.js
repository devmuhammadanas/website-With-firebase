import { Button, Space } from 'antd'
import React from 'react'
import { Link } from 'react-router-dom'
import { useAuthContext } from '../../Context/Index'

const NavBar = () => {
    const {isAuth, handleLogout} = useAuthContext()
    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
                <div className="container">
                    <Link className="navbar-brand" to={'/'}><b>MR</b> Architects</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link to={'/'} className="nav-link active">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link to={'/about'} className="nav-link active">About</Link>
                            </li>
                            <li className="nav-item">
                                <Link to={'/contact'} className="nav-link active">Contact</Link>
                            </li>
                            <li className="nav-item">
                                <Link to={'/project'} className="nav-link active">Project</Link>
                            </li>
                            <li className="nav-item">
                                <Link to={'/blog'} className="nav-link active">Blog</Link>
                            </li>
                        </ul>
                        <div className="d-flex">
                            {
                                !isAuth ?
                                 <Space>
                                <Link to={'/auth/register'}><Button color='cyan' variant='solid'>Register</Button></Link>
                                <Link to={'/auth/login'} ><Button color='danger' variant='solid'>Login</Button></Link>
                            </Space> 
                            : 
                            <Space>
                                <Button color='danger' variant='solid' onClick={handleLogout}>Logout</Button>
                                <Link to={'/dashboard'} ><Button color='cyan' variant='solid'>Dashboard</Button></Link>
                            </Space>
                            }
                            
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default NavBar
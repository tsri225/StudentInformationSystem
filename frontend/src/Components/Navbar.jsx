import React from 'react'
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
      <header className="navbar hero-text">
            <nav>
                <ul className="nav">
                    <li>
                        <Link to="/" className="nav-link">
                            Dashboard
                        </Link>
                    </li>
                    <li>
                        <Link to = "/students" className='nav-link'>
                            Student List
                        </Link>
                    </li>
                    <li>
                        <Link to = "/add-student" className='nav-link'>
                            Add Student
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
  )
}

export default Navbar

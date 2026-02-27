
import SearchCom from '../searchCom/searchCom'
import './navbar.css'
import { Link } from 'react-router-dom'

export default function Navbar() {
    return (
        <div className='navbar-container'>
            <h1>E-Pakistan</h1>
            <ul>
                <li><Link to="/amil">Home</Link></li>
                <li><Link to="/amil">All Product</Link></li>
                <li><Link to="/amil">SignUp</Link></li>
                <li><Link to="/amil">Kamal</Link></li>
                <li><Link to="/amil" >Cart(0)</Link></li>
            </ul>
            <SearchCom />
        </div>
    )
}

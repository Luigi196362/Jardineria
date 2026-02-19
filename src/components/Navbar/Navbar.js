import { Link } from 'react-router-dom';
import './Navbar.css'
function Navbar() {
    return (
        <header>
            <label><Link to="/" class="header-link">Jardineria</Link></label>

            <nav>
                <ul>
                    <li><Link to="/Plantas">Plantas</Link></li>
                    <li><Link to="/About">About</Link></li>
                    <li><Link to="/Contact">Contact</Link></li>
                    <li><Link to="/Blogs">Blogs</Link></li>
                    
                </ul>
            </nav>

        </header>
    );
}

export default Navbar;

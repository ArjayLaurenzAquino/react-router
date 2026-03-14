import styles from "./Navbar.module.css"
import { Link, NavLink } from "react-router-dom"
function Navbar() {
    return <div>
        <nav>
            <NavLink className={styles.links} to="/">HOME</NavLink>
            <NavLink className={styles.links} to="/Products"> PRODOTTI</NavLink>
            <NavLink className={styles.links} to="/AboutUs">CHI SIAMO</NavLink>
        </nav>
    </div>
}

export default Navbar
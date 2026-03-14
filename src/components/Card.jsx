import styles from "./Card.module.css"
import { Link } from "react-router-dom"

function Card(props) {
    const product = props.prodotti

    return <div key={product.id} className={`${styles.card} ${styles.boxflex}`}>
        <Link to={`/Products/${product.id}`}>{product.title}</Link>
        <img className={styles.imagebox} src={product.image} alt={product.title} />
        <div>{product.price.toFixed(2)}€</div>
    </div>
}

export default Card
import axios from "axios"
import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import styles from "./ProductDetail.module.css"

function ProductDetail() {

    const { id } = useParams()
    const productUrl = `https://fakestoreapi.com/products/${id}`
    const [product, setProduct] = useState(null)
    function getProduct() {

        axios.get(productUrl).then((results) => {
            const risultati = results.data
            setProduct(risultati)

        })
    }
    useEffect(getProduct, [id])

    if (product == null) {
        return <div>non carica</div>
    } else {
        return <div>


            <div className={styles.cardp}>
                <h2 className={styles.producttitle}>{product.title}</h2>
                <img className={styles.productimage} src={product.image} alt={product.title} />
                <h3 className={styles.pcategory}>{product.category}</h3>
                <p className={styles.pdescription}>{product.description}</p>
                <p className={styles.pprice}>{product.price.toFixed(2)}€</p>
                <p className={styles.prating}>Rating: {product.rating.rate} / 5</p>
            </div>






        </div>
    }
}

export default ProductDetail
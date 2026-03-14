import axios from "axios"
import { useState, useEffect } from "react"
import styles from "./HomePage.module.css"
import Card from "../components/Card"
function HomePage() {



    const apiUrl = "https://fakestoreapi.com/products"
    const [data, setData] = useState([])
    function getData() {

        axios.get(apiUrl).then((results) => {
            const risultati = results.data
            setData(risultati)

        })
    }
    useEffect(getData, [])


    return <div>
        <div className={styles.centered}>
            <h1 className={styles.spacetext}>Benvenuto in questo store!</h1>
            <h2 className={styles.spacetext}>I Migliori Prodotti</h2>

            <div className={`${styles.productsbox} ${styles.boxflex}`}>
                {data.filter((product) => {
                    return product.rating.rate > 4
                })
                    .map((product) => {

                        return <Card prodotti={product} />

                    })}

            </div>
        </div>


    </div>
}

export default HomePage
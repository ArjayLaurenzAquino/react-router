import axios from "axios"
import { useState, useEffect } from "react"
import Card from "../components/Card"
import styles from "./Products.module.css"



function Products() {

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

        <div className={`${styles.cardbox} ${styles.flexbox}`} >
            {data.map((product) => {
                return <Card prodotti={product} />
            })}
        </div>

    </div>
}

export default Products
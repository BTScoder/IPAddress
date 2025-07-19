import { useState, useEffect } from "react";

const useFetch = (url) => {
    const [data, setData] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        const fetchIspData = async () => {
            try {
                const rawData = await fetch(url)
                if (!rawData.ok) throw new Error("Failed to fetch")
                const data = await rawData.json()
                setData(data)
                // console.log("Fetched data",data)
                setError(null)
            } catch (err) {
                console.log(err)
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchIspData()
    }, [url])

    
    return {data};
}
 
export default useFetch;
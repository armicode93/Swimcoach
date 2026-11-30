
import { useEffect, useState } from 'react'

function Pools() {
    const [pools, setPools] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function fetchPools() {
            try {
                const response = await fetch('/api/pools')

                if (!response.ok) {
                    throw new Error('Unable to load pools.')
                }

                const data = await response.json()
                setPools(data)
            } catch (error) {
                console.error('Error loading pools:', error)
                setError('Unable to load swimming pools.')
            } finally {
                setLoading(false)
            }
        }

        fetchPools()
    }, [])

    if (loading) return <p>Loading pools...</p>
    if (error) return <p>{error}</p>

    return (
        <section className="pools-page">
            <h1>Find a swimming pool</h1>

            <div className="pools-list">
                {pools.map(pool => (
                    <article key={pool.id} className="pool-card">
                        <h2>{pool.name}</h2>
                        <p>{pool.address}</p>
                        <p>{pool.city}</p>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Pools

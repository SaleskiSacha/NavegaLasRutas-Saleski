import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../../config.js'
import ItemDetail from '../components/ItemDetail.jsx'

export default function ItemDetailContainer() {
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    async function fetchItem() {
      try {
        const docRef = doc(db, 'products', id)
        const docSnap = await getDoc(docRef)
        if (docSnap.exists()) {
          setItem({ id: docSnap.id, ...docSnap.data() })
        } else {
          setError('Producto no encontrado')
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchItem()
  }, [id])

  if (loading) return <p className="container">Cargando…</p>
  if (error) return <p className="container text-danger">{error}</p>
  return <ItemDetail item={item} />
}
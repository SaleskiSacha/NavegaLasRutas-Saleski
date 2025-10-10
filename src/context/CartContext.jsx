import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider')
  return ctx
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  // calcula cantidad total de unidades y subtotal
  const count = items.reduce((acc, it) => acc + it.qty, 0)
  const subtotal = items.reduce(
    (acc, it) => acc + it.qty * Number(it.price || 0),
    0,
  )

  function addItem(product, qty) {
    setItems(prev => {
      const existing = prev.find(p => p.id === product.id)
      if (existing) {
        return prev.map(p => (p.id === product.id ? { ...p, qty: p.qty + qty } : p))
      }
      return [...prev, { ...product, qty }]
    })
  }

  function removeItem(id) {
    setItems(prev => prev.filter(p => p.id !== id))
  }

  function clear() {
    setItems([])
  }

  return (
    <CartContext.Provider value={{ items, count, subtotal, addItem, removeItem, clear }}>
      {children}
    </CartContext.Provider>
  )
}
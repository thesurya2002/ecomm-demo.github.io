import { createContext, useContext, useMemo, useState } from 'react'
import { products } from '../data/products'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([
    {
      productId: products[0].id,
      quantity: 1,
    },
  ])

  const addToCart = (productId) => {
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.productId === productId)

      if (existingItem) {
        return currentItems.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [...currentItems, { productId, quantity: 1 }]
    })
  }

  const updateQuantity = (productId, nextQuantity) => {
    setItems((currentItems) => {
      if (nextQuantity <= 0) {
        return currentItems.filter((item) => item.productId !== productId)
      }

      return currentItems.map((item) =>
        item.productId === productId ? { ...item, quantity: nextQuantity } : item,
      )
    })
  }

  const increaseQuantity = (productId) => {
    const existingItem = items.find((item) => item.productId === productId)

    if (!existingItem) {
      addToCart(productId)
      return
    }

    updateQuantity(productId, existingItem.quantity + 1)
  }

  const decreaseQuantity = (productId) => {
    const existingItem = items.find((item) => item.productId === productId)

    if (!existingItem) {
      return
    }

    updateQuantity(productId, existingItem.quantity - 1)
  }

  const removeFromCart = (productId) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.productId !== productId),
    )
  }

  const clearCart = () => setItems([])

  const cartItems = useMemo(
    () =>
      items.map((item) => {
        const product = products.find(({ id }) => id === item.productId)
        return {
          ...item,
          product,
          lineTotal: (product?.price ?? 0) * item.quantity,
        }
      }),
    [items],
  )

  const value = useMemo(
    () => ({
      items: cartItems,
      itemCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
      total: cartItems.reduce((sum, item) => sum + item.lineTotal, 0),
      addToCart,
      updateQuantity,
      increaseQuantity,
      decreaseQuantity,
      removeFromCart,
      clearCart,
    }),
    [cartItems],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }

  return context
}

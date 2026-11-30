import React, { createContext, useContext, useMemo, useState } from 'react'
const StoreContext = createContext(null)
export function StoreProvider({children}) {
  const [cart,setCart] = useState([])
  const [wishlist,setWishlist] = useState([])
  const addToCart = (product, qty=1) => setCart(prev => {
    const found = prev.find(x => x.id === product.id)
    return found ? prev.map(x => x.id === product.id ? {...x,qty:x.qty+qty} : x) : [...prev,{...product,qty}]
  })
  const updateQty = (id,qty) => setCart(prev => qty < 1 ? prev.filter(x=>x.id!==id) : prev.map(x=>x.id===id?{...x,qty}:x))
  const toggleWish = id => setWishlist(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev,id])
  const value = useMemo(()=>({cart,wishlist,addToCart,updateQty,toggleWish,cartCount:cart.reduce((s,x)=>s+x.qty,0),subtotal:cart.reduce((s,x)=>s+x.price*x.qty,0)}),[cart,wishlist])
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
export const useStore = () => useContext(StoreContext)

'use client'
import { addProductToCartAction, clearCartAction, loadInitialCartStateAction, removeProductFromCartAction, setCartVisibilityAction, updateResumeInformationAction } from "@/reducers/cart/actions";
import { CartReducer, Product } from "@/reducers/cart/reducer";
import { createContext, ReactNode, useEffect, useReducer, useRef } from "react";

interface CartContextType {
  products: Product[],
  totalItemsCost: string,
  itemsQuantity: number,
  isCartVisible: boolean,
  setCartVisibility: (isVisible: boolean) => void,
  addProductToCart: (product: Product) => void,
  removeProductFromCart: (productId: string) => void,
  clearCart: () => void,
}

export interface CartState {
  products: Product[],
  totalItemsCost: string,
  itemsQuantity: number,
  isCartVisible: boolean,
}

export const CartContext = createContext({} as CartContextType)

interface CartContextProps {
  children: ReactNode
}

export function CartContextProvider({ children }: CartContextProps) {
  const [cartState, dispatch] = useReducer(
    CartReducer,
    {
      products: [],
      totalItemsCost: '',
      itemsQuantity: 0,
      isCartVisible: false
    },
  )

  const isFirstRender = useRef(true)
  const { products, totalItemsCost, itemsQuantity, isCartVisible} = cartState

  useEffect(() => {
    if (isFirstRender.current) {
      const storedStateAsJson = localStorage.getItem(
        '@ignite-shop:cart-state-1.0.0',
      )
      if (storedStateAsJson) {
        const cartInitialState = JSON.parse(storedStateAsJson)
    
        dispatch(loadInitialCartStateAction(cartInitialState))
        dispatch(updateResumeInformationAction())
        console.log('initial loading')
      }
      isFirstRender.current = false
    }
  }, [])

  useEffect(() => {
    const storedStateJSON = JSON.stringify(cartState)
    console.log('cart state change')
    console.log(cartState)
    localStorage.setItem('@ignite-shop:cart-state-1.0.0', storedStateJSON)
    dispatch(updateResumeInformationAction())
  }, [cartState])

 function setCartVisibility(isVisible: boolean) {
    dispatch(setCartVisibilityAction(isVisible))
  }

  function addProductToCart(product: Product) {
    dispatch(addProductToCartAction(product))
  }

  function removeProductFromCart(productId: string) {
    dispatch(removeProductFromCartAction(productId))
  }

  function clearCart() {
    dispatch(clearCartAction())
  }
  return(
    <CartContext.Provider
      value={{
        products,
        totalItemsCost,
        itemsQuantity,
        isCartVisible,
        setCartVisibility,
        addProductToCart,
        removeProductFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
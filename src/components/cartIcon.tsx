import { CartContext } from '@/contexts/CartContext'
import {CartButton, CartIconContainer, ItemsQuantityContainer} from '@/styles/components/cart'
import { HandbagIcon } from '@phosphor-icons/react'
import { useContext } from 'react'

export function CartIcon() {
  const { itemsQuantity, setCartVisibility } = useContext(CartContext)

  function handleOpenShoppingCart() {
    setCartVisibility(true)
  }
  
  return (
    <CartIconContainer>
      {!!itemsQuantity && <ItemsQuantityContainer>{itemsQuantity}</ItemsQuantityContainer>}
      <CartButton onClick={handleOpenShoppingCart} isEmpty={!itemsQuantity}>
        <HandbagIcon size={24}/> 
      </CartButton>
    </CartIconContainer>
  )
}
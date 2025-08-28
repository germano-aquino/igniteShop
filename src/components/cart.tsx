import { CloseButton, CartContainer, CartResumeContainer, ProductListContainer, ProductContainer, ConfirmBuyButton, CartTitle, ProductName, ProductPrice, RemoveProductButton } from "@/styles/components/cart"
import Image from "next/image"
import { X } from "@phosphor-icons/react"
import { useContext, useState } from "react"
import { CartContext } from "@/contexts/CartContext"
import axios from "axios"

export function ShoppingCart() {
  const { 
    isCartVisible,
    products, 
    itemsQuantity, 
    totalItemsCost, 
    setCartVisibility,
    removeProductFromCart,
    clearCart,
  } = useContext(CartContext)

  const [isCreatingCheckoutSession, setIsCreatingCheckoutSession] = useState(false)

  async function handleBuyProduct() {
    try {
      setIsCreatingCheckoutSession(true)

      const response = await axios.post('/api/checkout', {
        priceId: products.map((product) => product.priceId)
      })

      const { checkoutUrl } = response.data

      window.location.href = checkoutUrl
    } catch (err) {
      //Conectar com uma ferramenta de observabilidade (Datalog / Sentry)

      setIsCreatingCheckoutSession(false)
      alert('Falha ao redirecionar ao checkout!')
    } finally {
      clearCart()
    }
  }

  function handleCloseShoppingCart() {
    setCartVisibility(false)
  }

  function handleRemoveProductFromCart(productId: string) {
    removeProductFromCart(productId)
  }
  
  return (
    <CartContainer visibility={isCartVisible}>
      <header>
        <CloseButton onClick={handleCloseShoppingCart}><X size={24}/></CloseButton>
      </header>
      <CartTitle>Sacola de Compras</CartTitle>
      <ProductListContainer>
        {products.map((product) => {
          return (
            <ProductContainer key={product.id}>
              <Image src={product.imgUrl} width={94} height={94} alt=""/>
              <div>
                <ProductName>{product.name}</ProductName>
                <ProductPrice>{product.price}</ProductPrice>
                <RemoveProductButton onClick={() => handleRemoveProductFromCart(product.id)}>Remover</RemoveProductButton>
              </div>
            </ProductContainer>
          )
        })}
      </ProductListContainer>
      <footer>
        <CartResumeContainer>
          <p>Quantidade<span>{itemsQuantity > 1 ?  `${itemsQuantity} itens` : `${itemsQuantity} item`}</span></p>
          <strong>Valor Total<span>{totalItemsCost}</span></strong>
        </CartResumeContainer>
        <ConfirmBuyButton disabled={isCreatingCheckoutSession} onClick={handleBuyProduct}>Finalizar Compra</ConfirmBuyButton>
      </footer>
    </CartContainer>
  )
}

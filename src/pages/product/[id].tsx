import { CartContext } from '@/contexts/CartContext'
import { stripe } from '@/lib/stripe'
import { ImageContainer, ProductContainer, ProductDetails } from '@/styles/pages/product'
import { GetStaticPaths, GetStaticProps } from 'next'
import Head from 'next/head'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useContext } from 'react'
import Stripe from 'stripe'

interface ProductProps {
  product: {
    id: string,
    name: string,
    imageUrl: string,
    price: string,
    priceUnitAmount: number,
    description: string,
    defaultPriceId: string,
  }
}

export default function Product({ product }: ProductProps) {
  const { isFallback } = useRouter()
  const { addProductToCart } = useContext(CartContext)
  
  function handleAddProductToCart() {
    const cartProduct = {
      id: product.id,
      name: product.name,
      priceId: product.defaultPriceId,
      price: product.price,
      priceUnitAmount: product.priceUnitAmount,
      imgUrl: product.imageUrl,
    }

    addProductToCart(cartProduct)
  }

  if (isFallback) {
    <p>Loading...</p>
  } else {
    return (
      <>
        <Head>
          <title>{`${product.name} | Ignite Shop`}</title>
        </Head>

        <ProductContainer>
          <ImageContainer>
            <Image src={product.imageUrl} width={520} height={480} alt=""/>
          </ImageContainer>

          <ProductDetails>
            <h1>{product.name}</h1>
            <span>{product.price}</span>

            <p>{product.description}</p>
          
            <button onClick={handleAddProductToCart} >
              Colocar na sacola
            </button>
          </ProductDetails>
        </ProductContainer>
      </>
    )
  }
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [
      { params: {id: 'prod_Se8p2S9ssJR73V'}}
    ],
    fallback: true
  }
}

export const getStaticProps: GetStaticProps<any, { id:string }> = async ({ params }) => {
  const productId = params!.id
  
  const product = await stripe.products.retrieve(productId, {
    expand: ['default_price'],
  })

  const price = product.default_price as Stripe.Price

  return {
    props: {
      product: {
        id: product.id,
        name: product.name,
        imageUrl: product.images[0],
        price: new Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL',
        }).format(price.unit_amount ? price.unit_amount / 100 : 0),
        priceUnitAmount: price.unit_amount,
        description: product.description,
        defaultPriceId: price.id
      }
    },
    revalidate: 3600, // 1 hour
  }
}
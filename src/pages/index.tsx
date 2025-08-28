import Head from "next/head"
import Image from "next/image"
import { GetStaticProps } from "next"
import Link from 'next/link'

import { useKeenSlider } from 'keen-slider/react'
import Stripe from "stripe"

import { HomeContainer, Product, ProductFooter, SkeletonDescription, SkeletonProduct } from "@/styles/pages/home"
import { stripe } from "@/lib/stripe"
import { useRouter } from "next/router"
import { Skeleton } from "@mui/material"
import { BagIcon } from "@phosphor-icons/react"
import { useContext } from "react"
import { CartContext } from "@/contexts/CartContext"
import { Product as ProductProp} from "@/reducers/cart/reducer"


interface HomeProps {
  products: ProductProp[]
}


export default function Home({ products }: HomeProps) {
  const [sliderRef] = useKeenSlider({
    slides: {
      perView: 3,
      spacing: 48,
    }
  })

  const { addProductToCart } = useContext(CartContext)
  const { isFallback } = useRouter()
  const emptyArray = Array.apply(null ,Array(4))

  function handleAddProductToCart(product: ProductProp) {
    const cartProduct = {
      id: product.id,
      name: product.name,
      priceId: product.priceId,
      price: product.price,
      priceUnitAmount: product.priceUnitAmount,
      imgUrl: product.imgUrl,
    }

    addProductToCart(cartProduct)
  }

  return (
    <>
      <Head>
        <title>Home | Ignite Shop</title>
      </Head>
      <HomeContainer ref={sliderRef} className="keen-slider">      
        {isFallback ? (
          emptyArray.map((_, index) => {
            return (
              <SkeletonProduct className="keen-slider__slide" key={index}>
                <Skeleton variant="rounded" width={696} height={600} sx={{bgcolor: '#202024'}}/>

                <SkeletonDescription>
                  <Skeleton variant="rounded" width={330} height={32} sx={{bgcolor: '#202024'}}/>
                  <Skeleton variant="rounded" width={100} height={32} sx={{bgcolor: '#202024'}}/>
                </SkeletonDescription>
              </SkeletonProduct>
            )
          })
        ):(
          products.map(product => {
            return (
                <Product className="keen-slider__slide" key={product.id} >
                  <Link href={`/product/${product.id}`} prefetch={false}>
                    <Image src={product.imgUrl}  width={520} height={480} alt=""/>
                  </Link>

                  <ProductFooter>
                    <div>
                      <strong>{product.name}</strong>
                      <span>{product.price}</span>
                    </div>

                    <button onClick={() => handleAddProductToCart(product)}><BagIcon size={32}/></button>
                  </ProductFooter>
                </Product>
            )
        })
        )}
      </HomeContainer>
    </>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  const response = await stripe.products.list({
    expand: ['data.default_price']
  })

  const products = response.data.map(product => {
    const price = product.default_price as Stripe.Price
    
    return {
      id: product.id,
      name: product.name,
      imgUrl: product.images[0],
      price: new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
      }).format(price.unit_amount ? price.unit_amount / 100 : 0),
      priceUnitAmount: price.unit_amount,
      priceId: price.id
    }
  })
  return {
    props: {
      products,
    },
    revalidate: 3600 * 2, // 2 hours
  }
}
import { stripe } from "@/lib/stripe";
import { ImageContainer, ImagesListContainer, SuccessContainer } from "@/styles/pages/success";
import { GetServerSideProps } from "next";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Stripe from "stripe";

interface SuccessProps {
  customerName: string,
  products: {
    name: string,
    imageUrl: string,
    id: string,
  }[]
}

function getSuccessMessage(itemsQuantity: number) {
  if (itemsQuantity > 1) {
    return `${itemsQuantity} camisetas`
  } else {
    return `${itemsQuantity} camiseta`
  }
}

export default function Success({ customerName, products}: SuccessProps) {
  return (
    <>
      <Head>
        <title>Home | Ignite Shop</title>

        <meta name="robots" content="noindex"/>
      </Head>

      <SuccessContainer>
        <ImagesListContainer>
          {products.map((product) => {
            return (
              <ImageContainer key={product.id}>
                <Image src={product.imageUrl} width={120} height={110} alt=""/>
              </ImageContainer>
            )
          })}
        </ImagesListContainer>
        
        <h1>Compra efetuada</h1>

        <p>
          Uhuul <strong>{customerName}</strong>, sua compra de {getSuccessMessage(products.length)} já está a caminho da sua casa. 
        </p>
       
        <Link href='/'>
          Voltar ao catálogo
        </Link>
      </SuccessContainer>
    </>
  )
}

export const getServerSideProps: GetServerSideProps = async ({ query }) => {
  if (!query.session_id) {
    return {
      redirect: {
        destination: '/',
        permanent: false
      }
    }
  }
  
  const sessionId = String(query.session_id)
  
  const session = await stripe.checkout.sessions.retrieve(sessionId, {
    expand: ['line_items', 'line_items.data.price.product']
  })

  const customerName = session.customer_details?.name
  const products = session.line_items?.data.map((item) => item.price?.product) as Stripe.Product[]

  return {
    props: {
      customerName,
      products: products.map((product) => {
        return {
          name: product.name,
          imageUrl: product.images[0],
          id: product.id,
        }
      }) 
    }
  }
}
import { globalStyles } from "@/styles/global";
import type { AppProps } from "next/app";
import { Container } from "@/styles/pages/app";
import { ShoppingCart } from "@/components/cart";
import { CartContextProvider } from "@/contexts/CartContext";
import { Header } from "@/components/header";

globalStyles()

export default function App({ Component, pageProps }: AppProps) {
  return (
    <CartContextProvider>
      <Container>
        <Header />
        <ShoppingCart/>
        <Component {...pageProps} />
      </Container>
    </CartContextProvider>
  )
}

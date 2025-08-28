import { HeaderLayout } from '@/styles/components/header'
import Image from "next/image";
import logoImg from '@/assets/Logo.svg'
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CartIcon } from "./cartIcon";

export function Header() {
  const shouldDisplayCart = usePathname() !== '/success'

  return (
    <HeaderLayout shouldDisplayCart={shouldDisplayCart}>
      <Link href={'/'} prefetch={false} >
        <Image src={logoImg} alt="" />
      </Link>
      { shouldDisplayCart && <CartIcon/> }
    </HeaderLayout>
  )
}

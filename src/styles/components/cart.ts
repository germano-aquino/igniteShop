import { relative } from "path"
import { styled } from ".."

export const CartButton = styled('button', {
  display: 'flex',
  padding: '0.75rem',

  background: '$gray800',
  borderRadius: '6px',
  border: 'none',

  cursor: "pointer",

  variants: {
    isEmpty: {
      false: {
        color: '$gray300',
      },
      true: {
        color: '$gray500',
      }
    }
  },
})

export const ItemsQuantityContainer = styled('div', {
  color: '$white',
  backgroundColor: '$green500',

  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',

  position: 'relative',
  top: '-0.75rem',
  left: '3.75rem',
  
  width: '1.5rem',
  height: '1.5rem',
  borderRadius: '100%',
})

export const CartIconContainer = styled('div', {
  display: 'flex',
})

export const CartContainer = styled('div', {
  backgroundColor: '$gray800',
  width: '30rem',
  padding: '3rem 3rem',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',

  position: 'fixed',
  top: 0,
  right: 0,
  bottom: 0,

  header: {
    margin: '-0.875rem -0.875rem 0 0',
    textAlign: 'right',
  },

  footer: {
    position: 'fixed',
    bottom: 0,
    width: '24rem',
  },

  variants: {
    visibility: {
      true: {
        opacity: 100,
        'z-index': 1,
      },
      false: {
        opacity: 0,
        'z-index': -1,
      },
    }
  },
})

export const CloseButton = styled('button', {
  backgroundColor: 'transparent',
  color: '$gray500',
  border: 'none',
  cursor: 'pointer',
})

export const CartTitle = styled('p', {
  fontSize: '$xl',
  color: '$gray100',
})

export const ProductListContainer = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  marginTop: '2rem',
})

export const ProductContainer = styled('div', {
  display: 'flex',
  marginBottom: '1.5rem',
  justifyItems: 'right',
  
  img: {
    background: 'linear-gradient(180deg, #1ea483 0%, #7465d4 100%)',
    borderRadius: 8,
  },

  div: {
    display: 'flex',
    flexDirection: 'column',
    marginLeft: '1.25rem',
  }, 
})

export const ProductName = styled('p', {
  fontSize: '$md',
  lineHeight: 1.6,
})

export const ProductPrice = styled('p', {
  fontSize: '$md',
  fontWeight: 'bold',
  lineHeight: 1.6,
})

export const RemoveProductButton = styled('button', {
  lineHeight: 1.6,
  fontSize: '$sm',
  textAlign: 'left',
  fontWeight: 'bold',

  color: '$green500',
  background: 'transparent',
  border: 'none',
  
  marginTop: '0.75rem',
  cursor: 'pointer',

  '&:hover': {
    color: '$green300',
  }
})

export const CartResumeContainer = styled('div', {
  marginBottom: '3.5rem',
  width: 'inherit',

  p: {
    fontSize: '$sm',
    marginBottom: 0,
    lineHeight: 1.6,

    display: 'flex',
    justifyContent: 'space-between',
  },

  strong: {
    fontSize: '$md',
    lineHeight: 1.6,
  
    display: 'flex',
    justifyContent: 'space-between',
  },
})

export const ConfirmBuyButton = styled('button', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',

  width: '24rem',
  padding: '1.25rem 2rem',
  marginBottom: '3rem',
  
  backgroundColor: '$green500',
  color: '$gray100',

  lineHeight: 1.6,
  fontWeight: 'bold',
  fontSize: '$md',
  
  border: 'none',
  borderRadius: 8,

  cursor: 'pointer',

  '&:hover': {
    backgroundColor: '$green300',
  }
})
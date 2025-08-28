import { styled } from "..";

export const HomeContainer = styled('main', {
  display: 'flex',
  width: '100%',
  maxWidth: 'calc(100vw - ((100vw - 1180px) / 2))',
  marginLeft: 'auto',
  minHeight: '41rem',
})

export const Product = styled('div', {
  background: 'linear-gradient(180deg, #1ea483 0%, #7465d4 100%)',
  borderRadius: 8,
  cursor: 'pointer',
  position: 'relative',
  overflow: 'hidden',

  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',

  img: {
    objectFit: 'cover'
  },

  '&:hover': {
    footer: {
      transform: 'translateY(0%)',
      opacity: 1,
    }
  },
})

export const ProductFooter = styled('footer', {
  position: 'absolute',
  bottom: '0.25rem',
  left: '0.25rem',
  right: '0.25rem',
  padding: '2rem',

  borderRadius: 6,

  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',

  backgroundColor: 'rgba(0, 0, 0, 0.6)',

  transform: 'translateY(110%)',
  opacity: 0,
  transition: 'all 0.2s ease-in-out',
  cursor: 'default',

  div: {
    display: 'grid',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },

  button: {
    backgroundColor: '$green500',
    color: '$white',
    borderRadius: 6,
    border: 'none',
    padding: 12,
    cursor: 'pointer',

    '&:hover': {
      backgroundColor: '$green300',
    }
  },

  'strong': {
    fontSize: '$lg',
    color: '$gray100'
  },

  span: {
    fontSize: '$xl',
    fontWeight: 'bold',
    color: '$green300'
  },

})

export const SkeletonProduct = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden'
})

export const SkeletonDescription = styled('div', {
  display: 'flex',
  justifyContent: 'space-between',
  marginTop: '1.5rem'
})
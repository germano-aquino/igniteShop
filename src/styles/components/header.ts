import { styled } from "..";

export const HeaderLayout = styled('header', {
  padding: '2.5rem 0 2rem 0',
  position: 'fixed',
  top: 0,
  left: '50%',
  transform: 'translateX(-50%)',

  width: '100%',
  maxWidth: '73.75rem',

  display: 'flex',
  alignItems: 'center',
  variants: {
    shouldDisplayCart: {
      true: {
        justifyContent: 'space-between',
      },
      false: {
        justifyContent: 'center',
      },
    }
  }
})
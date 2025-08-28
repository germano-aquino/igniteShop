import { produce } from "immer";
import { ActionTypes } from "./actions";

export interface Product {
  id: string,
  name: string,
  priceId: string,
  price: string,
  priceUnitAmount: number,
  imgUrl: string,
}

interface CartState {
  products: Product[],
  totalItemsCost: string,
  itemsQuantity: number,
  isCartVisible: boolean,
}

export function CartReducer(state: CartState, action: any) {
  switch(action.type) {
    case(ActionTypes.SET_CART_VISIBILITY): {
      return produce(state, (draft) => {
        draft.isCartVisible = action.payload.isVisible
      })
    }

    case(ActionTypes.ADD_PRODUCT_TO_CART): {
      return produce(state, (draft) => {
        const isProductInCart = state.products.some((product) => {
          return product.id === action.payload.product.id
        })

        if (!isProductInCart) {
          draft.products.push(action.payload.product)
        }
      })
    }

    case(ActionTypes.REMOVE_PRODUCT_FROM_CART): {
      return produce(state, (draft) => {
        draft.products = state.products.filter((product) => product.id !== action.payload.id)
      })
    }

    case(ActionTypes.UPDATE_RESUME_INFORMATION): {
      return produce(state, (draft) => {
        draft.itemsQuantity = state.products.length
        
        const totalCostUnitAmount = state.products.reduce((acc, product) => {
          return acc + product.priceUnitAmount
        }, 0)
        draft.totalItemsCost = new Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL',
        }).format(totalCostUnitAmount ? totalCostUnitAmount / 100 : 0)
      })
    }

    case(ActionTypes.CLEAR_CART): {
      return produce(state, (draft) => {
        draft.products = []
        draft.isCartVisible = false
      })
    }

    case(ActionTypes.LOAD_INITIAL_CART_STATE): {
      return produce(state, (draft) => {
        draft.products = action.payload.products
        draft.isCartVisible = action.payload.isCartVisible
        draft.itemsQuantity = action.payload.itemsQuantity
        draft.totalItemsCost = action.payload.totalItemsCost
      })
    }

    default: 
      return state
  }
}
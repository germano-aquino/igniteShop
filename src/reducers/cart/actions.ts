import { CartState } from "@/contexts/CartContext"
import { Product } from "./reducer"

export enum ActionTypes {
  SET_CART_VISIBILITY = 'SET_CART_VISIBILITY',
  ADD_PRODUCT_TO_CART = 'ADD_PRODUCT_TO_CART',
  REMOVE_PRODUCT_FROM_CART = 'REMOVE_PRODUCT_FROM_CART',
  UPDATE_RESUME_INFORMATION = 'UPDATE_RESUME_INFORMATION',
  CLEAR_CART = 'CLEAR_CART',
  LOAD_INITIAL_CART_STATE = 'LOAD_INITIAL_CART_STATE',
}

export function setCartVisibilityAction(isVisible: boolean) {
  return {
    type: ActionTypes.SET_CART_VISIBILITY,
    payload: {
      isVisible
    }
  }
}

export function addProductToCartAction(product: Product) {
  return {
    type: ActionTypes.ADD_PRODUCT_TO_CART,
    payload: {
      product
    }
  }
}

export function removeProductFromCartAction(productId: string) {
  return {
    type: ActionTypes.REMOVE_PRODUCT_FROM_CART,
    payload: {
      id: productId
    }
  }
}

export function updateResumeInformationAction() {
  return {
    type: ActionTypes.UPDATE_RESUME_INFORMATION,
  }
}

export function clearCartAction() {
  return {
    type: ActionTypes.CLEAR_CART,
  }
}


export function loadInitialCartStateAction({ products, isCartVisible, itemsQuantity, totalItemsCost}: CartState) {
  return {
    type: ActionTypes.LOAD_INITIAL_CART_STATE,
    payload: {
      products,
      isCartVisible,
      itemsQuantity,
      totalItemsCost,
    }
  }
}
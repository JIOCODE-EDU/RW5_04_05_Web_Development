import { INCREMENT , DECREMENT , RESET } from "./ItemConstant";

export const itemIncrement =  () => {
  return {type:INCREMENT}
}

export const itemDecrement = () => {
  return {type:DECREMENT}
}

export const itemReset = () => {
  return {type:RESET}
}
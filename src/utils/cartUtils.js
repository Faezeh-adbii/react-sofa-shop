import { getFinalPrice } from "./priceUtils";

const  recalculate=(state, newItems)=>{
    const itemsCounter=newItems.reduce((sum , i)=> sum+i.quantity
    ,0)
    const total=newItems.reduce((sum , i)=>sum+getFinalPrice(i.price , i.discountPercent)*i.quantity 
    ,0)
    return {...state , selectedItems:newItems , itemsCounter , total}
}
export {recalculate}
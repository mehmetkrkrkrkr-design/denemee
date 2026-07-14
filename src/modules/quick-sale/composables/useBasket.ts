import {basketStore} from '../../../stores/basket.store'
import {findByBarcode} from '../services/productLookup.service'
export function useBasket(){
 async function scan(code){
   const p=await findByBarcode(code)
   basketStore.add(p)
 }
 return {basketStore,scan}
}
import {reactive} from 'vue'
export const basketStore=reactive({
 items:[],
 total:0,
 add(item){
   this.items.push(item)
   this.total=this.items.reduce((t,i)=>t+i.price,0)
 }
})
import {defineStore} from "pinia";
import {reactive} from "vue";

interface info{
  avatar?:string
  id:string
  phone?:string
  openid?:string
  name?:string
}

export default defineStore('pinia',() => reactive({
  token:'',
  info:{} as info
}))

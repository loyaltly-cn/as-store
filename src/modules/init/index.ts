import http from "@/modules/http";
import pinia from "@/modules/pinia";
const login = () => uni.login({
  provider:"weixin",
  success:res => http.post('auth/login/mp',{
    code:res.code
  }).then(res =>{
    pinia().token = res.data.token
    pinia().info = res.data.info
    http.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`
  })
})

export default () =>{
  console.log('init')
  http.get('test')
  uni.getStorage({
    key:'token',
    success:res =>{
      console.log(res)
    },
    fail:() => login()
  })
}

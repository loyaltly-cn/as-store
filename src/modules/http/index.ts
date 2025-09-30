import { createUniAppAxiosAdapter } from '@uni-helper/axios-adapter'
import axios from 'axios'

const http = axios.create({ adapter: createUniAppAxiosAdapter(),
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key':import.meta.env.VITE_X_API_KEY
  },
})

http.interceptors.request.use(config => {
  // LoadingBar.start()
  return config;
});

http.interceptors.response.use(response => {
  // LoadingBar.finish()
  return response;
}, error => {
  // LoadingBar.error()
  // error.response.data.message?Snackbar.error(error.response.data.message):Snackbar.error("服务器连接超时,请稍后重试")
  // handler(error.response.status)
  return Promise.reject(error);
});


const handler = (code:number) =>{
  switch (code){
    case 401:
      // storage.clear()
      setTimeout(() =>{
        // router.push('/login')
      },1500)
      break;
    default:break
  }
}
export default http

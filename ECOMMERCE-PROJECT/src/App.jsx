import {HomePage} from './pages/HomePage/HomePage.jsx'
import { CheckoutPage } from './pages/CheckoutPage/CheckoutPage.jsx'
import { OrdersPage } from './pages/OrdersPage/OrdersPage.jsx'
import { TrackingPage } from './pages/TrackingPage/TrackingPage.jsx'
import {Routes,Route} from 'react-router'
import './App.css'
import { useEffect ,useState} from 'react'
import axios from 'axios'


function App() {
  const [cart, setCart] = useState([]);
  useEffect(()=>{
    axios.get("http://localhost:3000/api/cart-items?expand=product").then((response) => {
      setCart(response.data);
    });
  },[]);

  let totalItem=0;
  cart.forEach((cartItem)=>{
    totalItem+=cartItem.quantity;
  })

  return (
    <>
      <Routes>
        <Route path='/' element={<HomePage cart={cart} totalItem={totalItem}/>}/>
        <Route path='checkout' element={<CheckoutPage cart={cart} totalItem={totalItem}/>}/>
        <Route path='orders' element={<OrdersPage totalItem={totalItem}/>}/>
        <Route path='tracking' element={<TrackingPage/>} />
      </Routes>
    </>
  )
}

export default App

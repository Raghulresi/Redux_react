import React from 'react'
import { Provider, useDispatch, useSelector } from 'react-redux'
import store from './store';
function Ticket(){
  const Tickets = useSelector((state)=>state.count);
const Booking = useDispatch();
  return(
    <div>
      <h1>Available Tickets Now is {Tickets}</h1>
      <button onClick={()=>Booking({type:'Purchased'})}>Book</button>
      <button onClick={()=>Booking({type:'Cancelled'})}>Cancel</button>
    </div>
  )
}
function Redux() {
  return (
    <Provider store={store}>
        <Ticket/>
       
    </Provider>
  )
}

export default Redux
import { createStore } from "redux";

const initialTickets = {count:100,count1:50};
const ticketManager = (state = initialTickets,action)=>{
    if(action.type =='Purchased'){
        return {...state,count:state.count-1}
    }
    else if(action.type=='Cancelled'){
        return{...state,count:state.count+1}
    }
    else{
        return state;
    }

}
const store = createStore(ticketManager)
export default store;

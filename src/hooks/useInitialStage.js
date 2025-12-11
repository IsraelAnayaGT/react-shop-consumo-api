import {useState}from "react";

const initialState={cart:[],}

const useInitialState = () => {
    const[estado, setState] = useState(initialState);

    const addtoCart = (payload) => {
        setState({...estado,cart:[...state.cart, payload]});
    };

    return{
        estado,
        addtoCart
    }
}

export default useInitialState;


import { useState, useCallback, useEffect } from "react";
import { handleText, setProducts, setText } from "./reducer";
import { useDispatch, useSelector } from "react-redux";
function App() {
  // const [text,setText] = useState('');
  // const [products,setProducts] = useState([]);
  // const [filteredProducts, setFilteredProducts] = useState([])

  const text = useSelector((state)=> state.filter.text);
  const products = useSelector((state)=> state.filter.products);
  const filteredProducts = useSelector((state)=> state.filter.filteredProducts);
  const dispatch = useDispatch();
useEffect(()=>{
  fetch('https://dummyjson.com/products').then((res)=>res.json()).then((data)=>{
   let product_list = data.products.map((val)=>{
         let obj = {};
         if(val.images && val.images[0]){
          obj.name = val.title;
          obj.price = val.price;
          obj.image = val.images[0];
          obj.desc = val.description;
         }
         return obj
       
      }).filter((data)=> data!= null)
      dispatch(setProducts(product_list))
  })
},[])

  function debounce(func,delay){
   let timer;
   return function(...args){
    clearTimeout(timer)
    timer = setTimeout(()=>{
       dispatch(func(...args))
    },delay)
   }
  }



const debounceFunction = useCallback(debounce(handleText,100),[filteredProducts])

  return (
    <div>
      <h1>Search : </h1>
      <input type='text' value={text} onChange={(e)=>{
        dispatch(setText(e.target.value))
        debounceFunction(e.target.value)
      }}></input>
      <div>
        {
          filteredProducts.map((data)=>(
            <div>
              <img src={data.image} width='40%'></img>
              <div>{data.name}</div>
              <div>{data.price}</div>
              <div>{data.desc}</div>
              </div>
          ))
        }
      </div>
    </div>
  );
}

export default App;

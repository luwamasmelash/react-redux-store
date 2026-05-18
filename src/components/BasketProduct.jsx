import { useSelector } from "react-redux"
import { Product } from "./Product";


export const BasketProduct = () => {
    const {products, total, amount} = useSelector((store) => store.basket);
    
  return (
    <div className="py-4 mx-w-4xl mx-aouto">
    {amount > 0 ? (<>
     <div>
        {products.map((product, i) =>
           <Product
             key={i}
             name={product.name}
             price={product.price}
             image={product.image}
             amount={product.amount}
            />
        )}
    </div>
    </>) : (<>
      <p className="text-2xl text-gray-700 font-medium text-center">Your Basket Is Empty 😢</p>
    </>)}
    <div className="flex flex-row items-center justify-evenly py-8">
        <p className="text-2xl font-medium">Total</p>
        <p className="text-2xl font-medium">${total.toFixed(2)}</p>
    </div>
    </div>
  )
}

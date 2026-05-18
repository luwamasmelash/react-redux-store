import { useDispatch } from "react-redux"
import { decreaseAmount, increaseAmount, removeItem, updateTotal } from "../features/basketSlice"

export const Product = ({name, price, image, amount}) => {
    const dispatch = useDispatch();

  return (
    <div className='flex flex-row items-center gap-8 px-10'>
        <img src={image} alt={name} className='w-40'/>
        <div className='w-1/2 px-10'>
            <p className='text-xl font-medium'>{name}</p>
            <p className='text-lg tracking-wide'>${price.toFixed(2)}</p>
            <button
             className='text-red-700 tracking-wide pt-1 pb-3 cursor-pointer hover:text-red-500'
             onClick={() =>{dispatch(removeItem({name}))}}
             >Remove</button>
        </div>
        <div className='flex flex-col items-center'>
            <p className='text-lg font-medium' >Amount</p>
            <div className='flex flex-row items-center gap-4 text-gray-600 font-medium'>
                <button 
                className='text-xl cursor-pointer hover:text-red-500'
                onClick={() => {
                    if(amount === 1){ 
                        dispatch(removeItem({name}));
                        return;
                    }
                    dispatch(decreaseAmount({name}));
                        
                }}
                >-</button>
                <p>{amount}</p>
                <button
                 className='text-xl cursor-pointer hover:text-red-500'
                 onClick={() => {dispatch(increaseAmount({name}))}}
                >+</button>
            </div>
        </div>
    </div>
  )
}

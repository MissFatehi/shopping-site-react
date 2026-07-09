import { Link, useParams } from "react-router";
import useProductStore from "../store/productStore";
import { useEffect } from "react";
import { useCartStore } from "../store/cartStore";

const ProductDetail = () => {
  const {id} = useParams();
  const product = useProductStore((state) => state.product);  
  const fetchProductById = useProductStore( (state)=> state.fetchProductById);
  const {cart,
  addToCart,
  increaseQuantity,
  decreaseQuantity} = useCartStore();

  const cartItem =cart.find((item)=>item.id === product.id)

  useEffect(() => {
    fetchProductById(id);
  }, [id,fetchProductById]);


  return (
    <section className="w-full flex justify-center gap-15 p-20">
      <div className="w-300 h-100">
        <img
          src={product?.images[0]}
          alt={product?.title}
          className="w-full h-full"
        />
      </div>
      <div className="flex flex-col gap-5">
        <h2 className="text-4xl">{product?.title}</h2>
        <p className="text-xl">****** 6Reviews</p>
        <p className="text-xl">{product?.price}</p>
        <p className="text-xl">{product?.description}</p>
        {cartItem?
        (
        <div className="flex gap-10 ">
          <div className="flex gap-3 px-3 border">
            <button onClick={()=> decreaseQuantity(product.id)}>-</button>
            <span>{cartItem?.quantity}</span>
            <button onClick={()=> increaseQuantity(product.id)}>+</button> 
          </div>
          <Link to="/cart"><p className="text-white bg-green-700 px-3 py-1 rounded-md">View Cart</p></Link>
        </div>
        ):
        (
        <button onClick={ ()=> {addToCart(product)}} className="w-[50%] py-5 bg-green-700 hover:scale-105 transition-all duration-150 text-white">Add to Cart</button>
        )
        }
        
      </div>
    </section>
  );
};
export default ProductDetail;

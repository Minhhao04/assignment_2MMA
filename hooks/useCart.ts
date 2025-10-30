import { useCartStore } from '../store/cartStore';

export const useCart = () => {
  // Subscribe to all cart state changes
  const items = useCartStore(state => state.items);
  const addToCart = useCartStore(state => state.addToCart);
  const removeFromCart = useCartStore(state => state.removeFromCart);
  const updateQuantity = useCartStore(state => state.updateQuantity);
  const clearCart = useCartStore(state => state.clearCart);
  
  // Calculate totals from current items state
  const getTotalPrice = () => {
    return items.reduce(
      (total, item) => total + (item.price * item.quantity),
      0
    );
  };
  
  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };
  
  const isInCart = (productId: number) => {
    return items.some(item => item.id === productId);
  };
  
  const getItemQuantity = (productId: number) => {
    const item = items.find(item => item.id === productId);
    return item?.quantity || 0;
  };
  
  return {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems,
    isInCart,
    getItemQuantity,
  };
};
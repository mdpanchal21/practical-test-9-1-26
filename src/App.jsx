import { useState, useEffect } from 'react';
import Header from './components/Header';
import ProductList from './pages/ProductList';
import Cart from './components/Cart';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setCartItems(parsedCart);
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('cart', JSON.stringify(cartItems));
    }
  }, [cartItems, isLoaded]);

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [
          ...prevItems,
          {
            id: product.id,
            name: product.title,
            price: product.price,
            quantity: 1,
            image: product.image,
          },
        ];
      }
    });
  };

  const incrementQuantity = (productId) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decrementQuantity = (productId) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === productId);
      if (existingItem && existingItem.quantity > 1) {
        return prevItems.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      } else {
        return prevItems.filter((item) => item.id !== productId);
      }
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  const getCartCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header cartCount={getCartCount()} />
      <div className="container mx-auto px-4 py-8 pt-24">
        <div className="flex gap-8">
          <div className="flex-1">
            <ProductList onAddToCart={addToCart} />
          </div>
          <div className="w-80 hidden lg:block">
            <div className="sticky top-24">
              <Cart 
                cartItems={cartItems} 
                onIncrement={incrementQuantity}
                onDecrement={decrementQuantity}
                onRemoveFromCart={removeFromCart} 
              />
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => setShowCart(!showCart)}
        className="lg:hidden fixed bottom-4 right-4 bg-blue-600 text-white rounded-full w-16 h-16 shadow-lg hover:bg-blue-700 transition-colors z-50"
      >
        <span className="text-2xl">🛒</span>
        {getCartCount() > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
            {getCartCount()}
          </span>
        )}
      </button>

      {showCart && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end">
          <div className="bg-white w-full max-h-[80vh] overflow-y-auto rounded-t-lg">
            <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
              <h2 className="text-xl font-bold">Cart</h2>
              <button
                onClick={() => setShowCart(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="p-4">
              <Cart 
                cartItems={cartItems} 
                onIncrement={incrementQuantity}
                onDecrement={decrementQuantity}
                onRemoveFromCart={removeFromCart} 
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

const Cart = ({ cartItems, onIncrement, onDecrement, onRemoveFromCart }) => {
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  };

  const totalAmount = calculateTotal();

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 min-h-[400px] flex flex-col overflow-hidden w-full max-w-full">
      <h2 className="text-2xl font-bold mb-4">Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-12">
          <div className="text-6xl mb-4">🛒</div>
          <p className="text-gray-500 text-lg font-medium">Your cart is empty</p>
          <p className="text-gray-400 text-sm mt-2">Add some products to get started!</p>
        </div>
      ) : (
        <>
          <div className="space-y-4 overflow-x-hidden flex-1 max-w-full w-full">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="border-b pb-4 min-w-0 w-full max-w-full"
              >
                <div className="flex gap-2 sm:gap-3 mb-2 min-w-0 w-full max-w-full">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 sm:w-16 sm:h-16 object-contain flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0 overflow-hidden max-w-full">
                    <h3 
                      className="font-semibold text-xs sm:text-sm line-clamp-2 break-words overflow-hidden" 
                      title={item.name}
                    >
                      {item.name}
                    </h3>
                    <p className="text-gray-500 text-xs sm:text-sm mt-1 truncate">${item.price}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-1 sm:gap-2 mt-2 w-full max-w-full">
                  <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                    <button
                      onClick={() => onDecrement(item.id)}
                      className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100 transition-colors text-gray-600 flex-shrink-0 text-sm"
                    >
                      −
                    </button>
                    <span className="font-semibold text-xs sm:text-sm min-w-[1.5rem] sm:min-w-[2rem] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onIncrement(item.id)}
                      className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100 transition-colors text-gray-600 flex-shrink-0 text-sm"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => onRemoveFromCart(item.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition-colors text-xs whitespace-nowrap flex-shrink-0"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold">Total:</span>
              <span className="text-2xl font-bold text-blue-600">${totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;


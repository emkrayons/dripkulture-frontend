const CartItem = ({ item, onRemove }) => {
  return (
    <div className="flex justify-between items-center border-b py-4">
      <div>
        <h2 className="font-semibold">{item.name}</h2>
        <p>Qty: {item.qty}</p>
        <p>₦{(item.price * item.qty).toLocaleString()}</p>
      </div>
      <button
        onClick={() => onRemove(item.id)}
        className="text-red-600 hover:underline"
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;

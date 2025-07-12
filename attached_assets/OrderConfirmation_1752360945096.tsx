export default function OrderConfirmation() {
  return (
    <div className="max-w-3xl mx-auto p-6 text-center">
      <h2 className="text-3xl font-bold text-green-600 mb-4">Thank You for Your Order!</h2>
      <p className="text-gray-700 mb-6">
        We've received your order and it's being processed. You’ll receive a confirmation email shortly.
      </p>
      <div className="bg-gray-50 border p-4 rounded shadow">
        <h3 className="text-xl font-semibold mb-2">Order Summary</h3>
        <p>Order ID: <strong>#AVE-001234</strong></p>
        <p>Total: <strong>$559.97</strong></p>
        <p>Shipping: <strong>FREE</strong></p>
      </div>
      <div className="mt-6">
        <a href="/" className="text-yellow-600 underline mr-6">Continue Shopping</a>
        <a href="/orders" className="text-blue-600 underline">View My Orders</a>
      </div>
    </div>
  );
}
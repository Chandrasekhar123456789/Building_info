export default function OrderSummary() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

      <div className="border rounded-lg p-4 mb-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-3xl font-bold">₹4,999</h3>
            <p className="text-sm text-gray-500">/ month</p>
          </div>

          <div className="text-right">
            <p className="text-xs text-blue-500">Selected Plan</p>
            <h4 className="font-semibold">Startup</h4>
          </div>
        </div>
      </div>

      <button className="w-full py-3 rounded-full border border-blue-300 text-blue-500 font-medium mb-4">
        Upgrade to Growth Plan
      </button>

      <div className="border rounded-lg p-4 mb-4">
        <div className="flex justify-between">
          <span>Wallet Balance</span>
          <button className="text-blue-500">Apply</button>
        </div>
      </div>

      <div className="border rounded-lg p-4 mb-4">
        <div className="flex justify-between mb-3">
          <span>Apply Coupon</span>
          <button className="text-blue-500">Apply</button>
        </div>

        <input
          type="text"
          placeholder="Enter coupon code"
          className="w-full border rounded-lg px-4 py-3"
        />
      </div>

      <div className="space-y-2 mb-6">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>₹14,999</span>
        </div>

        <div className="flex justify-between">
          <span>Tax</span>
          <span>₹1,079</span>
        </div>

        <div className="flex justify-between text-xl font-bold">
          <span>Total</span>
          <span className="text-blue-500">₹16,078</span>
        </div>
      </div>

      <button className="w-full bg-primary text-white py-4 rounded-lg font-semibold">
        Proceed to Payment
      </button>
    </div>
  )
}
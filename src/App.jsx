import Header from './components/layout/Header'
import BillingForm from './components/billing/BillingForm'
import OrderSummary from './components/billing/OrderSummary'

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      <Header />

      <div className="max-w-7xl mx-auto p-4 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <BillingForm />
          </div>

          <div>
            <OrderSummary />
          </div>
        </div>
      </div>
    </div>
  )
}
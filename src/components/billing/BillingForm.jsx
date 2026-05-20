import Input from '../common/Input'

export default function BillingForm() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <h2 className="text-2xl font-semibold mb-6">Review your details</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Company Name" placeholder="Company Name" />
        <Input label="Email" placeholder="Email" />
        <Input label="GST Number" placeholder="GST Number" />
        <Input label="PAN Number" placeholder="PAN Number" />
        <Input label="Street" placeholder="Street" />
        <Input label="City" placeholder="City" />
        <Input label="State" placeholder="State" />
        <Input label="Pincode" placeholder="Pincode" />
      </div>

      <div className="flex justify-end gap-4 mt-8">
        <button className="px-6 py-3 border rounded-lg">
          Cancel
        </button>

        <button className="px-6 py-3 bg-primary text-white rounded-lg">
          Save Details
        </button>
      </div>
    </div>
  )
}
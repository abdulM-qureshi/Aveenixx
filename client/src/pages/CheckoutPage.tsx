import { useState } from "react";
import { useAuth } from "../components/providers/AuthProvider";
import { useLocation } from "wouter";
import MainEcommerceLayout from "@/components/layout/MainEcommerceLayout";

function CheckoutContent() {
  const [step, setStep] = useState(1);
  const { user } = useAuth();
  const [, navigate] = useLocation();

  const goToNextStep = () => setStep((prev) => prev + 1);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>

      {step === 1 && (
        <div className="border p-4 rounded mb-4">
          <h3 className="text-lg font-semibold mb-2">1. Shipping Address</h3>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              type="text" 
              placeholder="Full Name" 
              className="border p-2 rounded" 
              defaultValue={user?.name || ""}
            />
            <input 
              type="text" 
              placeholder="Email Address" 
              className="border p-2 rounded" 
              defaultValue={user?.email || ""}
            />
            <input type="text" placeholder="Street Address" className="border p-2 rounded col-span-2" />
            <input type="text" placeholder="City" className="border p-2 rounded" />
            <input type="text" placeholder="Postal Code" className="border p-2 rounded" />
            <input type="text" placeholder="Country" className="border p-2 rounded col-span-2" />
            <button
              type="button"
              onClick={goToNextStep}
              className="col-span-2 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded"
            >
              Continue to Payment
            </button>
          </form>
        </div>
      )}

      {step === 2 && (
        <div className="border p-4 rounded mb-4">
          <h3 className="text-lg font-semibold mb-2">2. Payment Method</h3>
          <p className="mb-2">For demo purposes, payment is simulated.</p>
          <button
            onClick={goToNextStep}
            className="bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-6 rounded"
          >
            Confirm Payment
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="border p-4 rounded text-green-700 font-semibold">
          ✅ Order placed successfully! Thank you for your purchase.
          <button
            onClick={() => navigate("/")}
            className="block mt-4 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
          >
            Return to Home
          </button>
        </div>
      )}
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <MainEcommerceLayout>
      <CheckoutContent />
    </MainEcommerceLayout>
  );
}
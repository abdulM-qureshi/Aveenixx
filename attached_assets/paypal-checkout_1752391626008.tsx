import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import PayPalButton from "@/components/PayPalButton";

export default function PayPalCheckout() {
  return (
    <PayPalScriptProvider options={{ "client-id": process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "" }}>
      <div className="p-4 max-w-md mx-auto">
        <h2 className="text-xl font-bold mb-4">PayPal Checkout</h2>
        <PayPalButton amount="29.99" />
      </div>
    </PayPalScriptProvider>
  );
}
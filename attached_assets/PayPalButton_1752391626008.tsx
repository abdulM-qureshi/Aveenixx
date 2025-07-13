import { PayPalButtons } from "@paypal/react-paypal-js";

export default function PayPalButton({ amount }: { amount: string }) {
  return (
    <div className="w-full">
      <PayPalButtons
        style={{ layout: "vertical" }}
        createOrder={(data, actions) => {
          return actions.order.create({
            purchase_units: [{ amount: { value: amount } }],
          });
        }}
        onApprove={(data, actions) => {
          return actions.order.capture().then((details) => {
            alert("Transaction completed by " + details.payer.name.given_name);
            // You can post to your server here
          });
        }}
      />
    </div>
  );
}
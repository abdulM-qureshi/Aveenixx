import VendorForm from "@/components/vendor/VendorForm";
export default function RegisterVendorPage() {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Become a Vendor</h1>
      <VendorForm />
    </div>
  );
}
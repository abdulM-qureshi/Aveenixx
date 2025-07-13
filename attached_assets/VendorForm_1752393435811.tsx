import { useState } from "react";
export default function VendorForm() {
  const [type, setType] = useState("individual");
  return (
    <form className="space-y-4">
      <select onChange={(e) => setType(e.target.value)} value={type}>
        <option value="individual">Individual</option>
        <option value="company">Company</option>
      </select>
      <input type="text" placeholder="Business Name" required className="input" />
      <input type="email" placeholder="Email" required className="input" />
      <input type="text" placeholder="Store Name" required className="input" />
      <input type="file" />
      <button className="btn btn-primary">Register</button>
    </form>
  );
}
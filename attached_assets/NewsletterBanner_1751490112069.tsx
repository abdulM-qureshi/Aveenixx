export default function NewsletterBanner() {
  return (
    <div className="bg-yellow-100 dark:bg-yellow-800 text-center py-6">
      <p className="text-lg font-medium">Sign up to Newsletter and receive a <strong>$20 coupon</strong> for first shopping</p>
      <div className="mt-4 flex justify-center">
        <input type="email" placeholder="Enter your email" className="px-4 py-2 rounded-l w-64" />
        <button className="bg-yellow-400 px-4 py-2 rounded-r">Get My $20 Coupon</button>
      </div>
    </div>
  );
}

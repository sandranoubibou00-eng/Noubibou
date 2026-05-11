import React from "react";

export default function FooterComponent() {
  return (
    <footer className="bg-slate-950 text-slate-200">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 xl:grid-cols-[360px_1fr]">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-800">
                <span className="text-2xl font-bold">N</span>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white">Nest</h2>
                <p className="text-sm text-slate-400">Mart & Grocery</p>
              </div>
            </div>

            <p className="max-w-sm text-slate-400">         
              Awesome grocery store website template
            </p>

            <div className="space-y-3 text-sm text-slate-400">
              <div>
                <span className="font-semibold text-white">Address:</span> 5171 W Campbell Ave, Kent, Utah 53127 United States
              </div>
              <div>
                <span className="font-semibold text-white">Call Us:</span> (+91) - 540-025-124553
              </div>
              <div>
                <span className="font-semibold text-white">Email:</span> sale@Nest.com
              </div>
              <div>
                <span className="font-semibold text-white">Hours:</span> 10:00 - 18:00, Mon - Sat
              </div>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            <div>
              <h3 className="mb-6 text-lg font-semibold text-white">Company</h3>
              <ul className="space-y-3 text-sm text-slate-400">
                <li>About Us</li>
                <li>Delivery Information</li>
                <li>Privacy Policy</li>
                <li>Terms & Conditions</li>
                <li>Contact Us</li>
              </ul>
            </div>

            <div>
              <h3 className="mb-6 text-lg font-semibold text-white">Account</h3>
              <ul className="space-y-3 text-sm text-slate-400">
                <li>Sign In</li>
                <li>View Cart</li>
                <li>My Wishlist</li>
                <li>Track My Order</li>
                <li>Help Ticket</li>
              </ul>
            </div>

            <div>
              <h3 className="mb-6 text-lg font-semibold text-white">Corporate</h3>
              <ul className="space-y-3 text-sm text-slate-400">
                <li>Become a Vendor</li>
                <li>Affiliate Program</li>
                <li>Farm Business</li>
                <li>Farm Careers</li>
                <li>Our Suppliers</li>
              </ul>
            </div>

            <div>
              <h3 className="mb-6 text-lg font-semibold text-white">Popular</h3>
              <ul className="space-y-3 text-sm text-slate-400">
                <li>Milk & Flavoured Milk</li>
                <li>Butter and Margarine</li>
                <li>Eggs Substitutes</li>
                <li>Marmalades</li>
                <li>Sour Cream and Dips</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.5fr_1fr] items-start">
          <div className="space-y-4">
            <p className="text-sm text-slate-400">© 2022, Nest - HTML Ecommerce Template</p>
            <p className="text-sm text-slate-400">All rights reserved</p>
          </div>

          <div className="flex flex-col items-start gap-4 sm:items-end">
            <p className="text-sm font-semibold text-white">Install App</p>
            <div className="flex flex-wrap gap-3">
              <a href="#" className="inline-flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-300 transition hover:border-emerald-500">
                <span className="h-10 w-10 rounded-2xl bg-white text-slate-950 grid place-items-center font-bold"></span>
                <span>
                  <span className="block text-xs text-slate-500">Download on the</span>
                  <span className="font-semibold text-white">App Store</span>
                </span>
              </a>
              <a href="#" className="inline-flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-300 transition hover:border-emerald-500">
                <span className="h-10 w-10 rounded-2xl bg-white text-slate-950 grid place-items-center font-bold">▶</span>
                <span>
                  <span className="block text-xs text-slate-500">Get it on</span>
                  <span className="font-semibold text-white">Google Play</span>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-slate-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">Follow Us for up to 15% discount on your first subscribe</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span className="text-sm font-semibold text-white">Follow Us</span>
            <div className="flex items-center gap-3 text-emerald-400">
              <span className="h-9 w-9 rounded-full bg-slate-800 grid place-items-center">F</span>
              <span className="h-9 w-9 rounded-full bg-slate-800 grid place-items-center">T</span>
              <span className="h-9 w-9 rounded-full bg-slate-800 grid place-items-center">I</span>
              <span className="h-9 w-9 rounded-full bg-slate-800 grid place-items-center">P</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

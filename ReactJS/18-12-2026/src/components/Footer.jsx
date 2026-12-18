import React from "react";

const Footer = () => {
  return (
    <>
      {/* Footer */}
      <footer className="mt-10 border-t border-[#e8ddd5] bg-[#f9f1eb]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-8 px-5 py-8 md:grid-cols-4 lg:px-10">
          <div>
            <h3 className="text-lg font-extrabold">MonoVolt</h3>
            <p className="mt-2 max-w-xs text-[10px] leading-5 text-gray-500">
              Precision peripherals, studio audio, and modular hardware.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold">Shop</h4>
            <ul className="mt-3 space-y-2 text-[10px] text-gray-500">
              <li>Keyboards</li>
              <li>Audio & DACs</li>
              <li>Monitors</li>
              <li>Mice & Input</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold">Account</h4>
            <ul className="mt-3 space-y-2 text-[10px] text-gray-500">
              <li>Sign in / Register</li>
              <li>Saved Wishlist</li>
              <li>Shopping Cart</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold">Support</h4>
            <ul className="mt-3 space-y-2 text-[10px] text-gray-500">
              <li>2-Year Hardware Warranty</li>
              <li>support@monovolt.studio</li>
              <li>Contact Us</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#e8ddd5] py-4 text-center text-[10px] text-gray-500">
          © 2026 MonoVolt. All rights reserved.
        </div>
      </footer>
    </>
  );
};

export default Footer;

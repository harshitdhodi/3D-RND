"use client";

import React from "react";

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
}

export default function WhatsAppButton({
  phoneNumber = "+91-730 494 5823",
  message = "Hello RND Technosoft! I would like to discuss a project.",
}: WhatsAppButtonProps) {
  const cleanNumber = phoneNumber.replace(/\D/g, "");
  if (!cleanNumber) return null;

  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-50 flex items-center gap-3 focus:outline-none"
    >
      <span className="relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_28px_rgba(37,211,102,0.4)] ring-1 ring-white/20 transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-[#20bd5a] group-hover:shadow-[0_10px_36px_rgba(37,211,102,0.6)] group-active:scale-95">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping"
          style={{ animationDuration: "2.8s" }}
        />
        <svg
          viewBox="0 0 32 32"
          className="relative h-6 w-6 sm:h-7 sm:w-7 fill-current"
          aria-hidden="true"
        >
          <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.356.616 4.656 1.787 6.683L2.667 29.333l6.813-1.787A13.28 13.28 0 0 0 16.002 29.333C23.36 29.333 29.333 23.36 29.333 16S23.36 2.667 16.002 2.667zm7.771 18.928c-.325.917-1.915 1.755-2.64 1.861-.677.1-1.536.144-2.48-.155-.571-.181-1.307-.427-2.245-.832-3.952-1.707-6.533-5.685-6.731-5.947-.197-.261-1.605-2.133-1.605-4.069 0-1.936 1.013-2.885 1.376-3.28.363-.395.79-.496 1.051-.496.261 0 .523.005.752.016.245.011.571-.091.896.683.325.784 1.115 2.715 1.211 2.912.096.197.16.427.032.688-.128.261-.192.427-.389.656-.197.229-.411.512-.587.688-.197.197-.4.411-.171.805.229.395 1.019 1.68 2.187 2.72 1.504 1.339 2.773 1.755 3.168 1.952.395.197.624.165.853-.096.229-.261.981-1.147 1.243-1.541.261-.395.523-.325.88-.197.357.128 2.277 1.072 2.667 1.269.395.197.656.293.752.459.096.165.096.955-.229 1.872z" />
        </svg>
      </span>

      <span className="pointer-events-none hidden sm:inline-flex items-center rounded-full bg-[#11141b]/90 px-3.5 py-1.5 text-xs font-medium text-white shadow-lg ring-1 ring-white/10 backdrop-blur-md opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
        Chat on WhatsApp
      </span>
    </a>
  );
}

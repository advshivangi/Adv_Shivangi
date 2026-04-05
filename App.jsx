import React from "react";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export default function App() {
  return (
    <div className="font-sans text-gray-800">
      <header className="bg-blue-900 text-white p-6 text-center">
        <h1 className="text-3xl font-bold">Adv. Shivangi M Thakkar</h1>
        <p className="text-sm mt-2">Civil | Family | Revenue Lawyer in Ahmedabad</p>
      </header>

      <section className="p-10 bg-gray-100 text-center">
        <h2 className="text-2xl font-semibold">Trusted Legal Help in Ahmedabad</h2>
        <p className="mt-4 max-w-xl mx-auto">
          4+ years of experience helping clients with divorce, property disputes, maintenance, and land matters.
        </p>

        <div className="flex justify-center gap-4 mt-6 flex-wrap">
          <a href="https://wa.me/919328551590" className="bg-green-600 text-white px-6 py-3 rounded-2xl">
            <MessageCircle size={18}/> WhatsApp
          </a>
          <a href="tel:9328551590" className="bg-blue-900 text-white px-6 py-3 rounded-2xl">
            Call Now
          </a>
        </div>
      </section>

      <section className="p-10 text-center">
        <h2 className="text-xl font-semibold mb-4">Contact</h2>
        <p>(+91) 9328551590</p>
        <p>adv.shivangithakkar@gmail.com</p>
        <p>City Civil Court, Ahmedabad</p>
      </section>
    </div>
  );
}
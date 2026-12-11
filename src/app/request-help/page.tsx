
"use client";

import { useState } from "react";

export default function RequestHelp() {
  const [category, setCategory] = useState("Education");

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow">
        <h1 className="text-3xl font-bold text-green-800">
          Request Help | உதவி கோருங்கள்
        </h1>

        <p className="text-gray-600 mt-2 mb-8">
          Tell us how we can support you.
          உங்கள் தேவையை எங்களிடம் தெரிவிக்கவும்.
        </p>

        <form
  action="https://formsubmit.co/af3f376c3cbbcd38ac1117f594bdbbd5"
  method="POST"
  className="space-y-5"
>
          <div>
            <label className="block font-medium mb-2">Full Name</label>
            <input
  name="Full Name"
  required
  type="text"
  placeholder="Enter your name"
  className="w-full border rounded-lg p-3"
/>
          </div>

          <div>
            <label className="block font-medium mb-2">Contact Number</label>
            <input
  name="Contact Number"
  required
  type="tel"
  placeholder="Enter mobile number"
  className="w-full border rounded-lg p-3"
/>
          </div>

          <div>
            <label className="block font-medium mb-2">Type of Help</label>
            <select
  name="Type of Help"
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  className="w-full border rounded-lg p-3"
>
  <option>Education</option>
  <option>Sports</option>
</select>
          </div>

          <div>
            <label className="block font-medium mb-2">
              What help do you need?
            </label>
            <textarea
  name="Description"
  required
  rows={5}
  placeholder="Explain your requirement..."
  className="w-full border rounded-lg p-3"
/>
          </div>

        

          <button type="submit"
            className="w-full bg-green-700 text-white py-3 rounded-lg hover:bg-green-800">
            Submit Request
          </button>
        </form>
      </div>
    </main>
  );
}

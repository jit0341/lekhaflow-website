"use client";

import { useState, type FormEvent } from "react";

type ContactProps = { isHindi?: boolean };

export default function Contact({ isHindi = false }: ContactProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent("LekhaFlow demo request");
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nMessage: ${message}`
    );
    window.location.href = `mailto:support@lekhaflow.in?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] bg-slate-950 p-6 sm:p-8 text-slate-100 space-y-5">
      <div>
        <h3 className="text-2xl font-black text-white">
          {isHindi ? "डेमो के लिए संपर्क करें" : "Book Your Free Demo"}
        </h3>
        <p className="mt-2 text-sm text-slate-400">
          {isHindi ? "अपनी जानकारी भरें। आपका ईमेल ऐप खुलेगा।" : "Share your details and your email app will open with a prepared request."}
        </p>
      </div>
      <label className="block space-y-2 text-sm font-semibold">
        <span>{isHindi ? "आपका नाम" : "Your name"}</span>
        <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-teal-500" autoComplete="name" />
      </label>
      <label className="block space-y-2 text-sm font-semibold">
        <span>{isHindi ? "मोबाइल नंबर" : "Mobile number"}</span>
        <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-teal-500" autoComplete="tel" />
      </label>
      <label className="block space-y-2 text-sm font-semibold">
        <span>{isHindi ? "आपकी आवश्यकता" : "How can we help?"}</span>
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={4} className="w-full resize-y rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-teal-500" />
      </label>
      <button type="submit" className="w-full rounded-xl bg-teal-500 px-5 py-3 font-black text-slate-950 transition hover:bg-teal-400">
        {isHindi ? "ईमेल द्वारा भेजें" : "Send Demo Request"}
      </button>
      <p className="text-xs text-slate-500">This opens your email application; no information is submitted to this website.</p>
    </form>
  );
}

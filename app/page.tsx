'use client'

import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';

export default function Home() {
  const [email, setEmail] = useState('');
  const router = useRouter();

  useEffect(() => {
    const storedEmail = localStorage.getItem('orderEmail');
    if (!storedEmail) router.push("/login");
    setEmail(storedEmail || '');
  }, [router]);

  const createCheckoutSession = async () => {
    const res = await fetch("api//checkout", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body:JSON.stringify({ email }),
    });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    }
  };

  return (
    <div className="p-8 max-w-xl mx-auto text-center">
      <h1 className="text-2xl font-bold mb-4">Test webshop</h1>
      <p className="mb-4">Produkt: test T-shirt - 100 kr</p>
      <p className="mb-4">Inloggad som: {email}</p>
      <button onClick={createCheckoutSession} className="bg-blue-600 text-white px-4 py-2 rounded">
        Köp nu
      </button>
    </div>
  );

}
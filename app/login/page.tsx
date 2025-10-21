'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleLogin = async () => {
        setError('');

        const res = await fetch("/api/login", {
            method: 'POST',
            headers: { 'Content-type': 'application/json' },
            body: JSON.stringify({ email, password }),

        });
        if (res.ok) {
            router.push('/');
        } else {
            const data = await res.json();
            setError(data.message || "Fel vid inloggning");
        }
    };

    return (
        <div>
            <h1>Logga in</h1>
            <input
                type="email"
                placeholder="E-post"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mb-4 p-2 border rounded w-full"
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mb-4 p-2 border rounded w-full"         
            />
            {error && <p className="mb-4 text-red-600">{error}</p>}
            <button onClick={handleLogin} className="bg-blue-600 text-white px-4 py2 rounded">
                Logga in 
            </button>
        </div>
    )
/* Commit mydemowebshopfeproject2025 */
}
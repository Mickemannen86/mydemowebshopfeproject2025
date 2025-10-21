'use client'

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react"


export default function SuccessPage() {
    const [order, setOrder] = useState(null);
    const router = useRouter();

    useEffect(() => {
        const email = localStorage.getItem('orderEmail');
        if (!email) {
            router.push("/login");
            return;
        }

        const fetchOrder = async () => {
            const res = await fetch(`/api/order-by-email?email=${encodeURIComponent(email)}`);
            const data = await res.json();
            setOrder(data);
        };
        fetchOrder();
    }, [router]);

    if (!router) return <p className="text-center mt-8">Laddar din order...</p>

    return (
        <div className="p-8 max-w-xl mx-auto text-center">
            <h1 className="text-2xl font-bold mb-4">Tack för din beställning!</h1>
            <p className="mb-2">Produkt: {}</p>
            <p className="mb-2">Pris: {} kr</p>
            <p className="mb-2">E-post: {}</p>
        </div>
    );
      /* Commit mydemowebshopfeproject2025 Produkt: {order.product}, {price.product}, {order.product}*/
}

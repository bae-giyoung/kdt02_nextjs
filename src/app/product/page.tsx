import { Product } from "@/types/product";
import { products } from "./product";
import Link from "next/link";
import type { ReactNode } from "react";

export default async function ProductList() {
    const prlist: ReactNode = products.map((item: Product, idx) => 
                                    <li key={item.id + idx}>
                                        <Link href={`/product/${item.id}`} >{item.name}</Link>
                                    </li>
                                )
    return (
        <div>
            <ul>
            {prlist}
            </ul>
        </div>
    );
}
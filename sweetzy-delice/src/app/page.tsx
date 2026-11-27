"use cache"

import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import { IProduct } from "@/types/product.type";
import Link from "next/link";
import { MoveRight } from 'lucide-react';
import Footer from "@/components/Footer";


export default async function Home() {
    const resp = await fetch("http://localhost:3000/api/products")
    const bakeryData: IProduct[] = await resp.json()
    console.log(bakeryData);

    return (
        <>
            <Navbar />
            
            {/* banner */}

            <main>
                {/* featured product */}
                <section className="bg-[#FFF7ED] px-60 py-20">
                    <div className="bg-gray-200 flex justify-between items-center h-16">
                        <h1 className="font-bold">Top Products</h1>
                        <Link href={"/products"}>
                            <div className="flex items-center gap-1">
                                <p>See all</p>
                                <MoveRight size={18} />
                            </div>

                        </Link>
                    </div>
                    <div className="bg-green-200 grid grid-cols-5 gap-8">
                        {bakeryData.slice(0, 10).map((e) => {
                            return (
                                <ProductCard key={e._id.toString()} productCard={e} />
                            )
                        })}
                    </div>
                </section>
                
                {/* about */}
                <section className="bg-pink-200 h-30 px-60">
                    <div className="flex justify-center items-center">
                        <p className="text-center mt-4">
                            lorem ipsum dolor sit amet consectetur adipiscing elit qui repellendus id
                            quo reprehenderit ducimus velit dolor odio minus dolor officia ullamco
                            magna cupidatat est commodo est sit deleniti deserunt lorem in sit quos
                            proident excepturi nulla facere voluptatum id voluptas quidem in provident
                            est vel nulla lorem rerum et id
                        </p>
                    </div>
                </section>

            </main>

            {/* footer */}
            <Footer />
        </>
    );
}



import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import { IProduct } from "@/types/product.type";
import Link from "next/link";
import { MoveRight } from 'lucide-react';
import Footer from "@/components/Footer";
import { Suspense } from "react";
import Loading from "@/components/Loading";

async function HomeContent() {
    const resp = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products`)
    const bakeryData: IProduct[] = await resp.json()

    return (
        <main>

            {/* Banner */}
            <section className="bg-[#FCE6D5] px-6 py-12 md:py-16">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">

                    <div className="text-center md:text-left">
                        <p className="text-sm uppercase tracking-widest text-[#C2410C] font-semibold mb-3">
                            Sweet Moments, Sweet Treats
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-[#78350F]">
                            Make Every Day a Little Sweeter ♡
                        </h2>

                        <p className="text-[#92400E] mt-3">
                            Discover delicious treats made with love.
                        </p>

                        <Link
                            href="/products"
                            className="inline-block mt-6 bg-[#89573A] hover:bg-[#70452F] text-white px-7 py-3 rounded-full transition"
                        >
                            Shop Now
                        </Link>
                    </div>

                    <img
                        src="https://i0.wp.com/www.thelittleblogofvegan.com/wp-content/uploads/2022/05/vegan-orange-curd-cakes.jpg?w=1440&ssl=1"
                        alt="Sweet bakery treats"
                        className="w-full md:w-72 h-48 object-cover rounded-2xl"
                    />

                </div>
            </section>


            {/* featured product */}
            <section className="bg-[#FED7AA] px-60 py-20">
                <div className="flex justify-between items-center h-16">
                    <h1 className="font-bold text-lg text-[#78350F]">Top Products</h1>
                    <Link href={"/products"}>
                        <div className="flex items-center gap-1">
                            <p className="font-bold text-lg underline text-[#78350F]">See all</p>
                            <MoveRight size={18} color="#78350F" />
                        </div>

                    </Link>
                </div>
                <div className=" grid grid-cols-5 gap-8">
                    {bakeryData.slice(0, 10).map((e) => {
                        return (
                            <ProductCard key={e._id.toString()} productCard={e} />
                        )
                    })}
                </div>
            </section>

            {/* About Section */}
            <section className="bg-[#FCE6D5] px-6 md:px-16 lg:px-32 py-20">
                <div className="max-w-4xl mx-auto text-center">

                    <p className="text-sm font-semibold tracking-[0.25em] uppercase text-[#C2410C] mb-4">
                        About Sweetzy Délice
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold text-[#78350F] mb-6">
                        A Little Sweetness in Every Bite ♡
                    </h2>

                    <p className="text-[#92400E] text-base md:text-lg leading-8">
                        At Sweetzy Délice, we believe that every sweet moment deserves
                        something special. From delightful cakes to freshly baked treats,
                        our goal is to bring happiness to your day through delicious
                        creations made with love and care. Whether you are celebrating a
                        special occasion or simply treating yourself, there is always
                        something sweet waiting for you.
                    </p>

                    <div className="mt-8">
                        <Link
                            href="/products"
                            className="inline-block bg-[#89573A] hover:bg-[#70452F] text-white px-8 py-3 rounded-full font-semibold transition"
                        >
                            Explore Our Treats
                        </Link>
                    </div>

                </div>
            </section>
        </main>
    )
}


export default async function Home() {


    return (
        <>
            <Navbar />

            <Suspense fallback={<Loading />}>
                <HomeContent />
            </Suspense>

            {/* footer */}
            <Footer />
        </>
    );
}

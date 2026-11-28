import Link from "next/link"
import {  Mail, Phone, CakeSlice } from "lucide-react"

export default function Footer() {
    return (
        <footer className="bg-[#FFF7ED] text-[#78350F] border-t border-[#F3D5B5]">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

                    {/* Brand */}
                    <section className="flex flex-col gap-3">
                        <div className="flex items-center gap-2">
                            <CakeSlice size={28} className="text-[#C2410C]" />
                            <h2 className="text-xl font-bold">
                                Sweetzy Délice
                            </h2>
                        </div>

                        <p className="text-sm text-[#92400E] leading-6">
                            Sweet moments, freshly baked.
                            Bringing happiness to your day
                            with every bite.
                        </p>
                    </section>

                    {/* About */}
                    <section className="flex flex-col gap-3">
                        <h3 className="font-bold text-lg">
                            About Us
                        </h3>

                        <Link href="/" className="text-sm hover:text-[#C2410C] transition">
                            Our Story
                        </Link>

                        <Link href="/products" className="text-sm hover:text-[#C2410C] transition">
                            Our Products
                        </Link>
                    </section>

                    {/* Customer Service */}
                    <section className="flex flex-col gap-3">
                        <h3 className="font-bold text-lg">
                            Customer Service
                        </h3>

                        <p className="text-sm hover:text-[#C2410C] transition cursor-pointer">
                            Shipping Information
                        </p>

                        <p className="text-sm hover:text-[#C2410C] transition cursor-pointer">
                            Returns &amp; Refunds
                        </p>

                        <p className="text-sm hover:text-[#C2410C] transition cursor-pointer">
                            FAQs
                        </p>
                    </section>

                    {/* Social Media */}
                    <section className="flex flex-col gap-3">
                        <h3 className="font-bold text-lg">
                            Follow Our Sweet Journey
                        </h3>

                        <p className="text-sm text-[#92400E]">
                            Stay connected and discover our latest treats.
                        </p>

                        <div className="flex items-center gap-4 mt-2">
                            <a
                                href="mailto:hello@sweetzydelice.com"
                                aria-label="Email"
                                className="bg-[#FDE6D0] p-3 rounded-full hover:bg-[#F5CBA7] transition"
                            >
                                <Mail size={20} />
                            </a>

                            <a
                                href="081234567890"
                                aria-label="phone"
                                className="bg-[#FDE6D0] p-3 rounded-full hover:bg-[#F5CBA7] transition"
                            >
                                <Phone size={20} />
                            </a>
                        </div>
                    </section>

                </div>

                {/* Bottom section */}
                <div className="border-t border-[#F3D5B5] mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">

                    <p className="text-sm text-[#92400E]">
                        © 2026 Sweetzy Délice. For learning purpose only.
                    </p>

                    <p className="text-sm italic text-[#C2410C]">
                        Made with love &amp; a little sweetness ♡
                    </p>
                </div>
            </div>
        </footer>
    )
}


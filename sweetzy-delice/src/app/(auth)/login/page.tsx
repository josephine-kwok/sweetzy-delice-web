'use client'

import Footer from "@/components/Footer"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Mail, LockKeyhole, CakeSlice } from "lucide-react"

interface IInput {
    email: string
    password: string
}

export default function LoginPage() {
    const [input, setInput] = useState<IInput>({
        email: "",
        password: ""
    })
    const [error, setError] = useState<string>("")
    const [loading, setLoading] = useState(false)

    const router = useRouter()

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target

        setInput({
            ...input,
            [name]: value
        })
    }

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        try {
            setLoading(true)
            setError("")

            const resp = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/login`, {
                method: "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify(input)
            })

            const data = await resp.json()

            if (!resp.ok) {
                setError(data.message || "Unable to login")
                return
            }

            router.push("/")
            router.refresh()

        } catch (error) {
            setError("Something went wrong. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex flex-col bg-[#FFF7ED]">

            {/* Header */}
            <header className="border-b border-[#F3D5B5]">
                <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <CakeSlice size={30} className="text-[#C2410C]" />
                        <span className="text-2xl font-bold text-[#78350F]">
                            Sweetzy Délice
                        </span>
                    </Link>

                    <Link
                        href="/"
                        className="text-sm font-semibold text-[#92400E] hover:text-[#C2410C]"
                    >
                        Need Help?
                    </Link>
                </div>
            </header>

            {/* Main */}
            <main className="flex-1 flex items-center justify-center px-6 py-12">
                <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    {/* Left Section */}
                    <section className="flex flex-col items-center text-center md:text-left md:items-start">
                        <div className="mt-8 w-full max-w-md">
                            <img
                                src="/sweetzy-delice.png"
                                alt="Sweetzy Délice"
                                className="w-full max-h-64 object-contain"
                            />
                        </div>
                    </section>

                    {/* Login Form */}
                    <section className="w-full max-w-md mx-auto">
                        <form
                            onSubmit={handleLogin}
                            className="bg-white rounded-3xl shadow-lg border border-[#F3D5B5] p-8 md:p-10 flex flex-col gap-6"
                        >
                            <div className="text-center mb-2">
                                <h2 className="text-3xl font-bold text-[#78350F]">
                                    Log In
                                </h2>

                                <p className="text-sm text-[#A16245] mt-2">
                                    Sign in to your account
                                </p>
                            </div>

                            {error && ( <p className="bg-red-50 text-red-500 text-sm p-3 rounded-lg">{error}</p>)}

                            {/* Email */}
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-semibold text-[#78350F]">
                                    Email Address
                                </label>

                                <div className="flex items-center border border-[#E8CDB8] rounded-xl px-4 focus-within:border-[#C2410C] transition">
                                    <Mail size={20} className="text-[#A16245]" />

                                    <input
                                        name="email"
                                        type="email"
                                        placeholder="Enter your email"
                                        value={input.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full p-4 outline-none text-sm text-[#78350F] bg-transparent"
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-semibold text-[#78350F]">
                                    Password
                                </label>

                                <div className="flex items-center border border-[#E8CDB8] rounded-xl px-4 focus-within:border-[#C2410C] transition">
                                    <LockKeyhole size={20} className="text-[#A16245]" />

                                    <input
                                        name="password"
                                        type="password"
                                        placeholder="Enter your password"
                                        value={input.password}
                                        onChange={handleChange}
                                        required
                                        className="w-full p-4 outline-none text-sm text-[#78350F] bg-transparent"
                                    />
                                </div>
                            </div>

                            {/* Login Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-[#FAA2A2] hover:bg-[#F58B8B] disabled:opacity-60 text-white font-bold py-4 rounded-full transition shadow-sm"
                            >
                                {loading ? "Signing In..." : "Sign In"}
                            </button>

                            {/* Divider */}
                            <div className="flex items-center gap-4">
                                <div className="flex-1 border-t border-[#E8CDB8]" />
                                <span className="text-sm text-[#A16245]">OR</span>
                                <div className="flex-1 border-t border-[#E8CDB8]" />
                            </div>

                            {/* Register */}
                            <p className="text-center text-sm text-[#78350F]">
                                New to Sweetzy Délice?{" "}
                                <Link
                                    href="/register"
                                    className="font-bold text-[#C2410C] hover:underline"
                                >
                                    Register here
                                </Link>
                            </p>

                            {/* Terms */}
                            <p className="text-center text-xs text-[#A16245] leading-5">
                                By logging in, you agree to Sweetzy Délice
                                Terms of Service & Privacy Policy.
                            </p>
                        </form>
                    </section>
                </div>
            </main>

            {/* footer */}
            <Footer />
        </div>
    )
}

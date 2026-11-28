
import Link from "next/link"
import { redirect } from "next/navigation"
import { CakeSlice, User, AtSign, Mail, LockKeyhole } from "lucide-react"
import Footer from "@/components/Footer"

export default function RegisterPage() {

    const handleRegister = async (formData: FormData) => {
        "use server"

        const name = formData.get("name")
        const username = formData.get("username")
        const email = formData.get("email")
        const password = formData.get("password")

        const resp = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/register`, {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({ name, username, email, password })
        })

        const data = await resp.json()

        if (!resp.ok) {
            throw new Error(data.message || "Registration failed")
        }

        redirect("/login")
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
                    <section className="flex flex-col items-center text-center md:items-start md:text-left">
                        <div className="mt-8 w-full max-w-md">
                            <img
                                src="/sweetzy-delice.png"
                                alt="Sweetzy Délice"
                                className="w-full max-h-64 object-contain"
                            />
                        </div>
                    </section>

                    {/* Register Form */}
                    <section className="w-full max-w-md mx-auto">
                        <form
                            action={handleRegister}
                            className="bg-white rounded-3xl shadow-lg border border-[#F3D5B5] p-8 md:p-10 flex flex-col gap-5"
                        >

                            <div className="text-center mb-2">
                                <h2 className="text-3xl font-bold text-[#78350F]">
                                    Register
                                </h2>

                                <p className="text-sm text-[#A16245] mt-2">
                                    Create your Sweetzy account
                                </p>
                            </div>

                            {/* Name */}
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-semibold text-[#78350F]">
                                    Full Name
                                </label>

                                <div className="flex items-center border border-[#E8CDB8] rounded-xl px-4 focus-within:border-[#C2410C] transition">
                                    <User size={20} className="text-[#A16245]" />

                                    <input
                                        name="name"
                                        type="text"
                                        placeholder="Enter your name"
                                        required
                                        className="w-full p-3 outline-none text-sm text-[#78350F] bg-transparent"
                                    />
                                </div>
                            </div>

                            {/* Username */}
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-semibold text-[#78350F]">
                                    Username
                                </label>

                                <div className="flex items-center border border-[#E8CDB8] rounded-xl px-4 focus-within:border-[#C2410C] transition">
                                    <AtSign size={20} className="text-[#A16245]" />

                                    <input
                                        name="username"
                                        type="text"
                                        placeholder="Choose a username"
                                        required
                                        className="w-full p-3 outline-none text-sm text-[#78350F] bg-transparent"
                                    />
                                </div>
                            </div>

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
                                        required
                                        className="w-full p-3 outline-none text-sm text-[#78350F] bg-transparent"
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
                                        placeholder="Create a password"
                                        required
                                        className="w-full p-3 outline-none text-sm text-[#78350F] bg-transparent"
                                    />
                                </div>
                            </div>

                            {/* Register Button */}
                            <button
                                type="submit"
                                className="bg-[#FAA2A2] hover:bg-[#F58B8B] text-white font-bold py-4 rounded-full transition shadow-sm mt-2"
                            >
                                Create Account
                            </button>

                            {/* Divider */}
                            <div className="flex items-center gap-4">
                                <div className="flex-1 border-t border-[#E8CDB8]" />
                                <span className="text-sm text-[#A16245]">OR</span>
                                <div className="flex-1 border-t border-[#E8CDB8]" />
                            </div>

                    
                            {/* Login */}
                            <p className="text-center text-sm text-[#78350F]">
                                Already have an account?{" "}
                                <Link
                                    href="/login"
                                    className="font-bold text-[#C2410C] hover:underline"
                                >
                                    Login here
                                </Link>
                            </p>

                            {/* Terms */}
                            <p className="text-center text-xs text-[#A16245] leading-5">
                                By registering, you agree to Sweetzy Délice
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

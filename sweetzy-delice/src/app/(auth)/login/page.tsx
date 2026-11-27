'use client'

import { baseUrl } from "@/constant/baseUrl"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface IInput {
    email: string
    password: string
}

export default function LoginPage() {
    const [input, setInput] = useState<IInput>({email: "", password: ""})
    const [error, setError] = useState<string>("")
    const router = useRouter()

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target

        setInput({
            ...input,
            [name]: value
        })
    }
    
    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const resp = await fetch(`${baseUrl}/api/login`, {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(input)
        })

        const data = await resp.json()

        if(!resp.ok){
            setError(data.message)
            return
        }
        
        router.push("/register")
    }

    return (
        <div className="flex flex-col min-h-screen">
            <header>
                <div className="flex flex-row justify-around h-20">
                    <div className="flex flex-row items-center gap-3">
                        <img src="/sweetzy-delice.png" className="h-15" loading="eager"/>
                        <h2 className="font-bold text-2xl">Log In</h2>
                    </div>
                    <div className="flex flex-row items-center">
                        <h2 className="font-bold text-s">Need Help?</h2>
                    </div>
                </div>
            </header>
            <main className="flex-1 flex">
                <div className="flex flex-row flex-1 min-h-[65vh] justify-center items-center gap-40">
                    <div>
                        <img src="/sweetzy-delice.png" className="h-35 w-auto" alt="shopzy logo" />
                    </div>
                    <div>
                        <form className="bg-white shadow-md rounded-lg px-8 pt-6 pb-8 w-full h-[60vh] max-w-md flex flex-col gap-5" onSubmit={handleLogin}>
                            <div className="flex flex-col justify-center h-[8vh] mb-4">
                                <h2 className="text-xl">Log In</h2>
                            </div>
                            {error && <p className="text-red-400">{error}</p>}
                            <div className="flex flex-col gap-8">
                                <input
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    name="email"
                                    type="text"
                                    placeholder="Email"
                                    value={input.email}
                                    onChange={handleChange}
                                />
                                <input
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
                                    name="password"
                                    type="password"
                                    placeholder="Password"
                                    value={input.password}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="flex items-center justify-between mt-4">
                                <button
                                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
                                    type="submit"
                                >
                                    Sign In
                                </button>
                            </div>
                            <div className="flex items-center my-2">
                                <div className="flex-grow border-t border-[#89573A]" />
                                <span className="mx-4 flex-shrink text-m font-medium text-[#89573A]">
                                    OR
                                </span>
                                <div className="flex-grow border-t border-[#89573A]" />
                            </div>
                            <div className="flex flex-row gap-3">
                                <button className="border-1 w-1/2 h-10 hover:bg-yellow-400">
                                    Google
                                </button>
                                <button className="border-1 w-1/2 h-10 hover:bg-yellow-400">
                                    Facebook
                                </button>
                            </div>
                            <div className="mt-5">
                                <h3 className="text-center text-xs">
                                    By logging in, you agree to Sweetzy Delice Terms of Service &amp;
                                    Privacy Policy
                                </h3>
                            </div>
                            <div className="mt-5">
                                <h3 className="text-center text-xs">
                                    New to Swwetzy Delice? <Link href={"/register"}>Register here</Link> 
                                </h3>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
            <footer>
                <div className="grid grid-cols-3 bg-yellow-400 justify-items-center h-40">
                    <section className="flex flex-col gap-1 mt-4">
                        <h3 className="font-bold">About Shopzy</h3>
                        <p>About Us</p>
                    </section>
                    <section className="flex flex-col gap-1 mt-4">
                        <h3 className="font-bold">Shopping</h3>
                        <p>Shipping Information</p>
                        <p>Returns &amp; Refunds</p>
                    </section>
                    <section className="flex flex-col gap-1 mt-4">
                        <h3 className="font-bold">Follow Us</h3>
                        <p>Instagram</p>
                        <p>Facebook</p>
                    </section>
                </div>
            </footer>
        </div>

    )
}
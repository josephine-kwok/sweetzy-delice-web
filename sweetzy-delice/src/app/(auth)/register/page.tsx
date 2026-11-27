import { baseUrl } from "@/constant/baseUrl";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";


export default function RegisterPage() {
    
    const handleRegister = async (formData: FormData) => {
        "use server"

        const name = formData.get("name")
        const username = formData.get("username")
        const email = formData.get("email")
        const password = formData.get("password")

        const resp = await fetch(`${baseUrl}/api/register`, {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            }, 
            body: JSON.stringify({name, username, email, password})
        })

        const data = await resp.json()
        redirect("/login")
    }

    return (
        <div className="flex flex-col min-h-screen">
            <header>
                <div className="flex flex-row justify-around h-20">
                    <div className="flex flex-row items-center gap-3">
                        <img src="/sweetzy-delice.png" className="h-15" alt="sweetzy-delice logo" />
                        <h2 className="font-bold text-2xl">Register</h2>
                    </div>
                    <div className="flex flex-row items-center">
                        <h2 className="font-bold text-s">Need Help?</h2>
                    </div>
                </div>
            </header>
            <main className="flex-1 flex bg-[#F97316]">
                <div className="flex flex-row flex-1 min-h-[65vh] justify-center items-center gap-40">
                    <div>
                        <img src="/sweetzy-delice.png" className="h-35 w-auto" alt="sweetzy-delice logo" width={150} height={10}/>
                    </div>
                    <div>
                        <form className="bg-white shadow-md rounded-lg px-8 pt-6 pb-8 w-full h-[60vh] max-w-md flex flex-col" action={handleRegister}>
                            <div className="flex flex-col justify-center h-[8vh] mb-4">
                                <h2 className="text-xl">Register</h2>
                            </div>
                            <div className="flex flex-col gap-8">
                                <input
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    name="name"
                                    type="text"
                                    placeholder="Name"
                                />
                                <input
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    name="username"
                                    type="text"
                                    placeholder="Username"
                                />
                                <input
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    name="email"
                                    type="text"
                                    placeholder="Email"
                                />
                                <input
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
                                    name="password"
                                    type="password"
                                    placeholder="Password"
                                />
                            </div>
                            <div className="flex items-center justify-between mt-4">
                                <button
                                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
                                    type="submit"
                                >
                                    Register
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
                                    Already have an account? <Link href={"/login"}>Login here</Link>
                                </h3>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
            <footer className="bg-[#FFF7ED]">
                <div className="grid grid-cols-3 justify-items-center h-40">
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
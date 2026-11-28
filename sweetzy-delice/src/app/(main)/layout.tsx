import Footer from "@/components/Footer"
import Loading from "@/components/Loading"
import Navbar from "@/components/Navbar"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { Suspense } from "react"

interface IProps {
    children: React.ReactNode
}

async function MainContent(props: IProps) {
    const cookieStore = await cookies()
    const token = cookieStore.get("access_token")
    if (!token) redirect("/login")

    return <>{props.children}</>
}

// suspense -> menampilkan UI sementara ketika sebuah komponen belum siap menampilkan konten karna asynchronous
export default async function MainLayout(props: IProps) {
    return (
        <>
            <Navbar />
            <Suspense fallback={<Loading/>}>
                <MainContent  >
                    {props.children}
                </MainContent>
            </Suspense>
            <Footer />
        </>
    )
}
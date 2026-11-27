

export default function Footer() {
    return (
        <footer className="bg-[#FFF7ED] px-60">
            <div className="grid grid-cols-3 justify-items-center h-40">
                <section className="flex flex-col gap-1 mt-4">
                    <h3 className="font-bold">About Sweetzy Delice</h3>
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

    )
}
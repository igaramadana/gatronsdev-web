import { Navbar } from "@/components/Layouts/_Navbar"
import { FooterSection } from "@/components/Layouts/Section/_Footer"

export default function Catalog() {
    return (
        <main className="min-h-screen overflow-hidden bg-background text-foreground">
            <Navbar />
            <FooterSection />
        </main>
    )
}
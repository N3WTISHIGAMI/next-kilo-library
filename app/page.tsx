import { Navbar } from "@/components/landing/navbar"
import { LandingContent } from "@/components/landing/landing-content"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <LandingContent />
    </main>
  )
}

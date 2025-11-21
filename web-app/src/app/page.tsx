import { WalletConnect } from "@/components/wallet-connect";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <nav className="border-b p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          LoL Crypto Arena
        </h1>
        <WalletConnect />
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 text-center">
        <h2 className="text-5xl font-extrabold mb-6 tracking-tight">
          Compete in League. <br />
          <span className="text-blue-600">Win Crypto.</span>
        </h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join automated tournaments, climb the leaderboard, and get paid in USDC instantly on Base.
        </p>

        <div className="flex justify-center gap-4 mb-12">
          <Link href="/dashboard">
            <Button size="lg" className="text-lg px-8">
              Launch App
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <FeatureCard
            title="Instant Payouts"
            description="Smart contracts ensure you get paid immediately after winning."
          />
          <FeatureCard
            title="Automated Lobbies"
            description="No more waiting for admins. Riot API integration handles everything."
          />
          <FeatureCard
            title="Low Fees"
            description="Powered by Base L2 for near-zero gas fees."
          />
        </div>
      </section>
    </main>
  );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )
}

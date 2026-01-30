import Image from "next/image"
import Link from "next/link"
import { Send, ArrowRight, BarChart3, Zap, Shield, Users, Coins, Download } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Token Price Ticker */}
      <div className="bg-slate-800 px-4 py-1 text-xs text-white">
        <div className="container mx-auto flex items-center">
          <span className="mr-2">☀️ SolarChain [SLC]:</span>
          <span>0.0234 €</span>
          <span className="ml-1 text-red-400">[-0.06%]</span>
        </div>
      </div>

      {/* Navigation */}
      <header className="bg-sky-800 py-4">
        <div className="container mx-auto flex items-center justify-between px-4">
          <Link href="/" className="text-2xl font-bold text-white">
            <span className="uppercase">SolarChain</span>
          </Link>

          <nav className="hidden md:block">
            <ul className="flex space-x-6">
              <li>
                <Link href="/marketplace" className="border-b-2 border-white pb-1 text-white">
                  Marketplace
                </Link>
              </li>
              <li>
                <Link href="/token" className="text-white hover:border-b-2 hover:border-white hover:pb-1">
                  SLC Token
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white hover:border-b-2 hover:border-white hover:pb-1">
                  NFT
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white hover:border-b-2 hover:border-white hover:pb-1">
                  Updates
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white hover:border-b-2 hover:border-white hover:pb-1">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white hover:border-b-2 hover:border-white hover:pb-1">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white hover:border-b-2 hover:border-white hover:pb-1">
                  Platform rate
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white hover:border-b-2 hover:border-white hover:pb-1">
                  About us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white hover:border-b-2 hover:border-white hover:pb-1">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex items-center space-x-4">
            <div className="hidden md:block">
              <Link href="#" className="text-white">
                EN
              </Link>
            </div>
            <Link href="/login">
              <Button className="bg-transparent font-semibold text-white hover:bg-white/10 border border-white">
                LOG IN
              </Button>
            </Link>
            <Button className="md:hidden" variant="ghost" size="icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white"
              >
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative flex-1 bg-gradient-to-b from-sky-800 to-sky-700">
        {/* Update the hero section image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="Solar panels on rooftops with city skyline"
            fill
            className="object-cover opacity-40"
            priority
          />
        </div>
        <div className="container relative z-10 mx-auto flex min-h-[600px] flex-col justify-center px-4 pb-32 pt-16">
          <div className="max-w-2xl">
            <h1 className="mb-6 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
              Your renewable energy marketplace
            </h1>
            <p className="mb-8 text-lg text-white/90 md:text-xl">
              SolarChain energy marketplace is the #1 marketplace for energy consumers who are interested in lowering
              their electricity costs, and renewable energy producers who are interested in increasing their profit on
              surplus production.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/registration">
                <Button className="bg-yellow-400 font-semibold text-slate-900 hover:bg-yellow-300">REGISTRATION</Button>
              </Link>
              <Link href="/marketplace">
                <Button className="bg-yellow-400 font-semibold text-slate-900 hover:bg-yellow-300">
                  MARKETPLACE PRICES
                </Button>
              </Link>
            </div>
          </div>
        </div>
        {/* Curved bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full">
            <path d="M0 120H1440V0C1440 0 1252.94 120 720 120C187.06 120 0 0 0 0V120Z" fill="white" />
          </svg>
        </div>
      </main>

      {/* Stats Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-sky-600 md:text-4xl">25K+</p>
              <p className="text-slate-600">Active Users</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-sky-600 md:text-4xl">15.2 GWh</p>
              <p className="text-slate-600">Energy Traded</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-sky-600 md:text-4xl">€2.5M</p>
              <p className="text-slate-600">User Savings</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-sky-600 md:text-4xl">12K+</p>
              <p className="text-slate-600">Solar Producers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabbed Section */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-800 md:text-4xl">Explore Our Platform</h2>

          <Tabs defaultValue="marketplace" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
              <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
              <TabsTrigger value="producers">For Producers</TabsTrigger>
              <TabsTrigger value="consumers">For Consumers</TabsTrigger>
              <TabsTrigger value="technology">Technology</TabsTrigger>
            </TabsList>

            <TabsContent value="marketplace" className="mt-4">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">Peer-to-Peer Energy Trading</h3>
                  <p className="text-slate-600 mb-4">
                    Our blockchain-powered marketplace enables direct energy trading between producers and consumers,
                    eliminating middlemen and reducing costs for everyone involved.
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="#16A34A"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-slate-700">Real-time energy pricing</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="#16A34A"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-slate-700">Secure blockchain transactions</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="#16A34A"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-slate-700">Transparent fee structure</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="#16A34A"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-slate-700">Automated smart contracts</span>
                    </li>
                  </ul>
                  <Link href="/marketplace">
                    <Button className="flex items-center gap-2">
                      Explore Marketplace <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
                {/* Update the marketplace tab image */}
                <div className="rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src="/placeholder.svg?height=600&width=800"
                    alt="Solar energy marketplace dashboard showing energy trading"
                    width={800}
                    height={600}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="producers" className="mt-4">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Update the producers tab image */}
                <div className="rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src="/placeholder.svg?height=600&width=800"
                    alt="Technicians installing solar panels on a residential roof"
                    width={800}
                    height={600}
                    className="w-full h-auto"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">Maximize Your Solar Investment</h3>
                  <p className="text-slate-600 mb-4">
                    As a renewable energy producer, you can sell your surplus energy directly to consumers at
                    competitive prices, maximizing your return on investment and helping build a sustainable future.
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="#16A34A"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-slate-700">Higher returns than traditional grid selling</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="#16A34A"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-slate-700">Set your own energy prices</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="#16A34A"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-slate-700">Real-time production monitoring</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="#16A34A"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-slate-700">Automatic payment settlement</span>
                    </li>
                  </ul>
                  <Link href="/registration">
                    <Button className="flex items-center gap-2">
                      Register as Producer <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="consumers" className="mt-4">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">Reduce Your Energy Costs</h3>
                  <p className="text-slate-600 mb-4">
                    As a consumer, you can purchase clean, renewable energy directly from local producers at prices
                    lower than traditional utility providers, while supporting sustainable energy production.
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="#16A34A"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-slate-700">Lower electricity costs</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="#16A34A"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-slate-700">Access to 100% renewable energy</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="#16A34A"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-slate-700">Transparent pricing and usage</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="#16A34A"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-slate-700">Support local energy producers</span>
                    </li>
                  </ul>
                  <Link href="/registration">
                    <Button className="flex items-center gap-2">
                      Register as Consumer <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
                {/* Update the consumers tab image */}
                <div className="rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src="/placeholder.svg?height=600&width=800"
                    alt="Modern home with solar panels and illuminated windows at dusk"
                    width={800}
                    height={600}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="technology" className="mt-4">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Update the technology tab image */}
                <div className="rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src="/placeholder.svg?height=600&width=800"
                    alt="Digital representation of blockchain connected to solar energy grid"
                    width={800}
                    height={600}
                    className="w-full h-auto"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">Powered by Blockchain</h3>
                  <p className="text-slate-600 mb-4">
                    Our platform leverages advanced blockchain technology to ensure secure, transparent, and efficient
                    energy trading with minimal transaction costs and maximum reliability.
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="#16A34A"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-slate-700">Smart contract automation</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="#16A34A"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-slate-700">Immutable transaction records</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="#16A34A"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-slate-700">Energy-efficient consensus mechanism</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="#16A34A"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="text-slate-700">Decentralized verification</span>
                    </li>
                  </ul>
                  <Button className="flex items-center gap-2">
                    Learn About Our Technology <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-800 md:text-4xl">Key Platform Features</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="mb-2 h-12 w-12 rounded-lg bg-sky-100 p-2 text-sky-600">
                  <BarChart3 className="h-8 w-8" />
                </div>
                <CardTitle>Real-time Analytics</CardTitle>
                <CardDescription>
                  Monitor your energy production and consumption with detailed analytics and insights.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="#16A34A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-slate-700">Production forecasting</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="#16A34A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-slate-700">Usage patterns</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="#16A34A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-slate-700">Financial reporting</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 h-12 w-12 rounded-lg bg-sky-100 p-2 text-sky-600">
                  <Zap className="h-8 w-8" />
                </div>
                <CardTitle>Smart Grid Integration</CardTitle>
                <CardDescription>
                  Seamlessly connect with smart meters and grid systems for automated energy management.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="#16A34A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-slate-700">Grid balancing support</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="#16A34A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-slate-700">Demand response capabilities</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 h-12 w-12 rounded-lg bg-sky-100 p-2 text-sky-600">
                  <Shield className="h-8 w-8" />
                </div>
                <CardTitle>Secure Transactions</CardTitle>
                <CardDescription>
                  Every energy transaction is secured by blockchain technology for maximum trust and transparency.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="#16A34A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-slate-700">Encrypted data transfer</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="#16A34A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-slate-700">Tamper-proof records</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="#16A34A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-slate-700">Multi-signature verification</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Solar Image Gallery */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-800 md:text-4xl">
            Powering Homes With Solar Energy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="overflow-hidden rounded-lg shadow-lg">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Close-up of modern solar panels on residential roof"
                width={800}
                height={600}
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-white">
                <h3 className="font-semibold text-slate-800">High-Efficiency Solar Panels</h3>
                <p className="text-slate-600">Modern solar technology capturing maximum energy from the sun</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg shadow-lg">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Team of technicians installing solar panels on a house"
                width={800}
                height={600}
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-white">
                <h3 className="font-semibold text-slate-800">Professional Installation</h3>
                <p className="text-slate-600">Expert technicians ensuring optimal panel placement and setup</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg shadow-lg">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Suburban home with solar panels and lights on at evening time"
                width={800}
                height={600}
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-white">
                <h3 className="font-semibold text-slate-800">Powered Homes</h3>
                <p className="text-slate-600">Clean energy powering homes day and night through our platform</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg shadow-lg">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Solar panel monitoring system with technician"
                width={800}
                height={600}
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-white">
                <h3 className="font-semibold text-slate-800">Monitoring & Maintenance</h3>
                <p className="text-slate-600">Regular system checks ensuring optimal performance</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg shadow-lg">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Neighborhood with multiple homes with solar panels"
                width={800}
                height={600}
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-white">
                <h3 className="font-semibold text-slate-800">Community Solar</h3>
                <p className="text-slate-600">Neighborhoods coming together to share clean energy resources</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg shadow-lg">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Family enjoying evening in well-lit home powered by solar energy"
                width={800}
                height={600}
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-white">
                <h3 className="font-semibold text-slate-800">Sustainable Living</h3>
                <p className="text-slate-600">
                  Families enjoying the benefits of renewable energy in their daily lives
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Token Section */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-yellow-400 text-slate-900 hover:bg-yellow-300">SLC Token</Badge>
              <h2 className="text-3xl font-bold mb-6 md:text-4xl">Power the Future with SolarChain Token</h2>
              <p className="mb-6 text-slate-300">
                The SLC token is the native cryptocurrency of our platform, enabling seamless transactions, governance
                participation, and exclusive benefits for token holders.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Coins className="h-5 w-5 text-yellow-400" />
                    <span className="font-semibold">Token Utility</span>
                  </div>
                  <p className="text-sm text-slate-300">Pay for energy, earn rewards, and access premium features</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-5 w-5 text-yellow-400" />
                    <span className="font-semibold">Governance</span>
                  </div>
                  <p className="text-sm text-slate-300">Vote on platform upgrades and policy changes</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link href="/token">
                  <Button className="bg-yellow-400 text-slate-900 hover:bg-yellow-300">Buy SLC Token</Button>
                </Link>
                <Link href="/token">
                  <Button variant="outline" className="text-white border-white hover:bg-white/10 border-2">
                    Token Economics
                  </Button>
                </Link>
              </div>
            </div>
            {/* Update the token section image */}
            <div className="rounded-lg overflow-hidden">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="SLC Token visualization with solar energy background"
                width={800}
                height={600}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Update the mobile app image */}
            <div className="order-2 md:order-1">
              <Image
                src="/placeholder.svg?height=800&width=400"
                alt="Mobile app showing solar energy production and consumption dashboard"
                width={400}
                height={800}
                className="mx-auto h-auto max-w-[300px]"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-3xl font-bold mb-6 md:text-4xl">Manage Your Energy On The Go</h2>
              <p className="mb-6 text-slate-600">
                Download our mobile app to monitor your energy production, track your earnings, and manage your
                transactions from anywhere, anytime.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-6 w-6 rounded-full bg-sky-100 flex items-center justify-center text-sky-600">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M10 3L4.5 8.5L2 6"
                        stroke="#0284c7"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800">Real-time Monitoring</h3>
                    <p className="text-slate-600">Track your energy production and consumption in real-time</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-6 w-6 rounded-full bg-sky-100 flex items-center justify-center text-sky-600">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M10 3L4.5 8.5L2 6"
                        stroke="#0284c7"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800">Instant Notifications</h3>
                    <p className="text-slate-600">Get alerts for transactions, price changes, and system updates</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-6 w-6 rounded-full bg-sky-100 flex items-center justify-center text-sky-600">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M10 3L4.5 8.5L2 6"
                        stroke="#0284c7"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800">Secure Wallet</h3>
                    <p className="text-slate-600">Manage your SLC tokens and transaction history securely</p>
                  </div>
                </li>
              </ul>
              <div className="flex flex-wrap gap-4">
                <Button className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800">
                  <Download className="h-4 w-4" /> App Store
                </Button>
                <Button className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800">
                  <Download className="h-4 w-4" /> Google Play
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-800 md:text-4xl">What Our Users Say</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-sky-100 overflow-hidden">
                    <Image
                      src="/placeholder.svg?height=100&width=100"
                      alt="User avatar"
                      width={100}
                      height={100}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <CardTitle className="text-base">Sarah Johnson</CardTitle>
                    <CardDescription>Solar Producer</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  "Since joining SolarChain, I've increased my solar panel ROI by 32%. The platform makes it easy to
                  sell my excess energy directly to consumers at better rates than my utility company offered."
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-sky-100 overflow-hidden">
                    <Image
                      src="/placeholder.svg?height=100&width=100"
                      alt="User avatar"
                      width={100}
                      height={100}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <CardTitle className="text-base">Michael Chen</CardTitle>
                    <CardDescription>Energy Consumer</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  "I've reduced my monthly energy bills by 25% while supporting local renewable energy producers. The
                  transparency of blockchain technology gives me confidence in every transaction."
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-sky-100 overflow-hidden">
                    <Image
                      src="/placeholder.svg?height=100&width=100"
                      alt="User avatar"
                      width={100}
                      height={100}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <CardTitle className="text-base">Elena Rodriguez</CardTitle>
                    <CardDescription>Community Solar Manager</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  "Our community solar project connects 50+ households with clean energy. SolarChain's platform handles
                  all the complex transactions automatically, making energy distribution simple and fair."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Before & After Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-800 md:text-4xl">The Solar Transformation</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-lg shadow-lg">
                <Image
                  src="/placeholder.svg?height=600&width=800"
                  alt="Home before solar installation with traditional energy usage"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
                <div className="absolute top-4 left-4 bg-slate-800 text-white px-4 py-2 rounded-full">Before</div>
              </div>
              <div className="p-4">
                <h3 className="text-xl font-semibold text-slate-800">Traditional Energy Consumption</h3>
                <ul className="mt-2 space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="h-5 w-5 rounded-full bg-red-100 flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M9 3L3 9"
                          stroke="#ef4444"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M3 3L9 9"
                          stroke="#ef4444"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-slate-700">Higher electricity bills</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-5 w-5 rounded-full bg-red-100 flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M9 3L3 9"
                          stroke="#ef4444"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M3 3L9 9"
                          stroke="#ef4444"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-slate-700">Carbon footprint impact</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-5 w-5 rounded-full bg-red-100 flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M9 3L3 9"
                          stroke="#ef4444"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M3 3L9 9"
                          stroke="#ef4444"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-slate-700">Dependency on utility companies</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-lg shadow-lg">
                <Image
                  src="/placeholder.svg?height=600&width=800"
                  alt="Same home after solar installation with lights on and solar panels"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
                <div className="absolute top-4 left-4 bg-green-600 text-white px-4 py-2 rounded-full">After</div>
              </div>
              <div className="p-4">
                <h3 className="text-xl font-semibold text-slate-800">Solar-Powered Home</h3>
                <ul className="mt-2 space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="#16A34A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-slate-700">Reduced energy costs by up to 70%</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="#16A34A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-slate-700">Zero carbon emissions from energy use</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="#16A34A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-slate-700">Energy independence and income from surplus</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-sky-800 to-sky-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">Join the Renewable Energy Revolution</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg">
            Whether you're a producer looking to maximize your renewable energy investment or a consumer wanting to
            reduce costs while supporting sustainability, SolarChain has a solution for you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/registration">
              <Button className="bg-yellow-400 text-slate-900 hover:bg-yellow-300">Get Started Today</Button>
            </Link>
            <Button variant="outline" className="border-white text-white hover:bg-white/10 border-2">
              Schedule a Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Telegram Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button className="h-14 w-14 rounded-full bg-sky-500 p-0 shadow-lg hover:bg-sky-600">
          <Send className="h-6 w-6 text-white" />
        </Button>
      </div>
    </div>
  )
}


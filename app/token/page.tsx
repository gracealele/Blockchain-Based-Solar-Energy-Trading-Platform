import Image from "next/image"
import Link from "next/link"
import { Send, BarChart3, Shield, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function TokenPage() {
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
                <Link href="/marketplace" className="text-white hover:border-b-2 hover:border-white hover:pb-1">
                  Marketplace
                </Link>
              </li>
              <li>
                <Link href="/token" className="border-b-2 border-white pb-1 text-white">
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
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <Badge className="mb-4 bg-yellow-400 text-slate-900">SLC Token</Badge>
              <h1 className="mb-4 text-3xl font-bold md:text-5xl">SolarChain Token</h1>
              <p className="mb-6 text-lg text-slate-300">
                The native cryptocurrency powering the renewable energy marketplace. SLC tokens enable secure
                transactions, governance participation, and exclusive benefits for token holders.
              </p>
              <div className="mb-8 grid grid-cols-2 gap-6 md:grid-cols-3">
                <div className="rounded-lg bg-slate-800 p-4">
                  <p className="text-sm text-slate-400">Current Price</p>
                  <p className="text-xl font-bold">€0.0234</p>
                </div>
                <div className="rounded-lg bg-slate-800 p-4">
                  <p className="text-sm text-slate-400">Market Cap</p>
                  <p className="text-xl font-bold">€12.5M</p>
                </div>
                <div className="rounded-lg bg-slate-800 p-4">
                  <p className="text-sm text-slate-400">Circulating Supply</p>
                  <p className="text-xl font-bold">534M SLC</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button className="bg-yellow-400 text-slate-900 hover:bg-yellow-300">Buy SLC Token</Button>
                <Button variant="outline" className="border-white text-white hover:bg-white/10 border-2">
                  Whitepaper
                </Button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative h-64 w-64 md:h-80 md:w-80">
                <Image
                  src="/placeholder.svg?height=400&width=400"
                  alt="SLC Token 3D visualization"
                  width={400}
                  height={400}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Token Stats */}
      <section className="border-b py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-sky-600">1.2B</p>
              <p className="text-sm text-slate-600">Total Supply</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-sky-600">534M</p>
              <p className="text-sm text-slate-600">Circulating Supply</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-sky-600">45K+</p>
              <p className="text-sm text-slate-600">Token Holders</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-sky-600">€12.5M</p>
              <p className="text-sm text-slate-600">Market Cap</p>
            </div>
          </div>
        </div>
      </section>

      {/* Token Utility */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-slate-800">Token Utility</h2>
            <p className="mx-auto max-w-2xl text-slate-600">
              SLC tokens are designed to power every aspect of the SolarChain ecosystem, providing multiple benefits to
              holders
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="mb-2 h-12 w-12 rounded-lg bg-sky-100 p-2 text-sky-600">
                  <BarChart3 className="h-8 w-8" />
                </div>
                <CardTitle>Platform Currency</CardTitle>
                <CardDescription>Use SLC tokens to pay for energy transactions with reduced fees</CardDescription>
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
                    <span className="text-slate-700">50% reduced transaction fees</span>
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
                    <span className="text-slate-700">Instant settlement</span>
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
                    <span className="text-slate-700">Cross-border energy trading</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 h-12 w-12 rounded-lg bg-sky-100 p-2 text-sky-600">
                  <Users className="h-8 w-8" />
                </div>
                <CardTitle>Governance</CardTitle>
                <CardDescription>Participate in platform governance and decision-making</CardDescription>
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
                    <span className="text-slate-700">Vote on platform upgrades</span>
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
                    <span className="text-slate-700">Propose new features</span>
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
                    <span className="text-slate-700">Shape platform policies</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 h-12 w-12 rounded-lg bg-sky-100 p-2 text-sky-600">
                  <Shield className="h-8 w-8" />
                </div>
                <CardTitle>Staking & Rewards</CardTitle>
                <CardDescription>Stake tokens to earn rewards and unlock premium features</CardDescription>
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
                    <span className="text-slate-700">Earn passive income (5-12% APY)</span>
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
                    <span className="text-slate-700">Priority access to new energy listings</span>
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
                    <span className="text-slate-700">Reduced platform fees based on stake</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Token Distribution */}
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-slate-800">Token Distribution</h2>
            <p className="mx-auto max-w-2xl text-slate-600">
              SLC tokens are distributed to ensure long-term sustainability and growth of the platform
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="flex justify-center">
              <div className="h-80 w-80 rounded-full bg-slate-200">
                {/* This would be a pie chart in a real implementation */}
                <div className="flex h-full w-full items-center justify-center">
                  <p className="text-lg font-medium text-slate-500">Token Distribution Chart</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-4 w-4 rounded-full bg-sky-500"></span>
                    <span className="font-medium">Public Sale</span>
                  </div>
                  <span className="font-medium">40%</span>
                </div>
                <p className="text-sm text-slate-600">400 million SLC tokens available for public purchase</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-4 w-4 rounded-full bg-indigo-500"></span>
                    <span className="font-medium">Platform Development</span>
                  </div>
                  <span className="font-medium">25%</span>
                </div>
                <p className="text-sm text-slate-600">
                  250 million SLC tokens allocated for ongoing platform development and improvements
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-4 w-4 rounded-full bg-green-500"></span>
                    <span className="font-medium">Ecosystem Growth</span>
                  </div>
                  <span className="font-medium">15%</span>
                </div>
                <p className="text-sm text-slate-600">
                  150 million SLC tokens for partnerships, grants, and ecosystem expansion
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-4 w-4 rounded-full bg-yellow-500"></span>
                    <span className="font-medium">Team & Advisors</span>
                  </div>
                  <span className="font-medium">10%</span>
                </div>
                <p className="text-sm text-slate-600">
                  100 million SLC tokens for the team and advisors (vested over 3 years)
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-4 w-4 rounded-full bg-red-500"></span>
                    <span className="font-medium">Reserve</span>
                  </div>
                  <span className="font-medium">10%</span>
                </div>
                <p className="text-sm text-slate-600">
                  100 million SLC tokens held in reserve for future strategic initiatives
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Buy */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-slate-800">How to Buy SLC Tokens</h2>
            <p className="mx-auto max-w-2xl text-slate-600">
              Follow these simple steps to purchase SLC tokens and join the renewable energy revolution
            </p>
          </div>

          <div className="mx-auto max-w-4xl">
            <div className="relative">
              <div className="absolute left-8 top-0 h-full w-1 bg-sky-200 md:left-1/2 md:-ml-0.5"></div>

              <div className="mb-12 md:mb-0">
                <div className="relative flex md:justify-between">
                  <div className="flex md:w-1/2">
                    <div className="relative z-10 mr-4 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-sky-600 text-white md:absolute md:left-1/2 md:-ml-8">
                      <span className="text-xl font-bold">1</span>
                    </div>
                    <div className="pt-3 md:w-full md:pl-16 md:pr-8">
                      <h3 className="mb-2 text-xl font-semibold text-slate-800">Create an Account</h3>
                      <p className="text-slate-600">
                        Register on the SolarChain platform or one of our partner exchanges to get started.
                      </p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2"></div>
                </div>
              </div>

              <div className="mb-12 md:mb-0">
                <div className="relative flex md:justify-between">
                  <div className="hidden md:block md:w-1/2"></div>
                  <div className="flex md:w-1/2">
                    <div className="relative z-10 mr-4 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-sky-600 text-white md:absolute md:left-1/2 md:-ml-8">
                      <span className="text-xl font-bold">2</span>
                    </div>
                    <div className="pt-3 md:w-full md:pl-16 md:pr-8">
                      <h3 className="mb-2 text-xl font-semibold text-slate-800">Complete KYC Verification</h3>
                      <p className="text-slate-600">
                        Verify your identity to comply with regulations and ensure secure transactions.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-12 md:mb-0">
                <div className="relative flex md:justify-between">
                  <div className="flex md:w-1/2">
                    <div className="relative z-10 mr-4 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-sky-600 text-white md:absolute md:left-1/2 md:-ml-8">
                      <span className="text-xl font-bold">3</span>
                    </div>
                    <div className="pt-3 md:w-full md:pl-16 md:pr-8">
                      <h3 className="mb-2 text-xl font-semibold text-slate-800">Deposit Funds</h3>
                      <p className="text-slate-600">
                        Add funds to your account using bank transfer, credit card, or cryptocurrency.
                      </p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2"></div>
                </div>
              </div>

              <div>
                <div className="relative flex md:justify-between">
                  <div className="hidden md:block md:w-1/2"></div>
                  <div className="flex md:w-1/2">
                    <div className="relative z-10 mr-4 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-sky-600 text-white md:absolute md:left-1/2 md:-ml-8">
                      <span className="text-xl font-bold">4</span>
                    </div>
                    <div className="pt-3 md:w-full md:pl-16 md:pr-8">
                      <h3 className="mb-2 text-xl font-semibold text-slate-800">Purchase SLC Tokens</h3>
                      <p className="text-slate-600">
                        Buy SLC tokens at the current market price and store them in your secure wallet.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 flex justify-center">
              <Button className="bg-yellow-400 text-slate-900 hover:bg-yellow-300">Buy SLC Tokens Now</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Exchanges */}
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-slate-800">Available on Exchanges</h2>
            <p className="mx-auto max-w-2xl text-slate-600">
              SLC tokens are available on the following exchanges and platforms
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4">
            <div className="flex flex-col items-center">
              <div className="mb-4 h-16 w-16 rounded-full bg-white p-2 shadow-md">
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-lg font-bold text-slate-800">Ex 1</span>
                </div>
              </div>
              <p className="font-medium text-slate-700">Exchange One</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="mb-4 h-16 w-16 rounded-full bg-white p-2 shadow-md">
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-lg font-bold text-slate-800">Ex 2</span>
                </div>
              </div>
              <p className="font-medium text-slate-700">Exchange Two</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="mb-4 h-16 w-16 rounded-full bg-white p-2 shadow-md">
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-lg font-bold text-slate-800">Ex 3</span>
                </div>
              </div>
              <p className="font-medium text-slate-700">Exchange Three</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="mb-4 h-16 w-16 rounded-full bg-white p-2 shadow-md">
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-lg font-bold text-slate-800">Ex 4</span>
                </div>
              </div>
              <p className="font-medium text-slate-700">Exchange Four</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 py-12 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-2xl font-bold md:text-3xl">Ready to Join the SolarChain Ecosystem?</h2>
          <p className="mx-auto mb-6 max-w-2xl">
            Purchase SLC tokens today and become part of the renewable energy revolution.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="bg-yellow-400 text-slate-900 hover:bg-yellow-300">Buy SLC Tokens</Button>
            <Button variant="outline" className="border-white text-white hover:bg-white/10 border-2">
              Download Whitepaper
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


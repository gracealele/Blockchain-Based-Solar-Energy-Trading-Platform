import Image from "next/image"
import Link from "next/link"
import { Send, Filter, Download, BarChart3 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function MarketplacePage() {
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

      {/* Page Header */}
      <div className="bg-gradient-to-r from-sky-800 to-sky-600 py-12 text-white">
        <div className="container mx-auto px-4">
          <h1 className="mb-4 text-3xl font-bold md:text-4xl">Energy Marketplace</h1>
          <p className="mb-6 max-w-2xl text-lg text-white/90">
            Browse and trade renewable energy directly with producers in your area. Our blockchain-powered marketplace
            ensures secure, transparent transactions with no middlemen.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/registration">
              <Button className="bg-yellow-400 font-semibold text-slate-900 hover:bg-yellow-300">
                Join as Producer
              </Button>
            </Link>
            <Link href="/registration">
              <Button className="bg-yellow-400 font-semibold text-slate-900 hover:bg-yellow-300">
                Join as Consumer
              </Button>
            </Link>
            <Button variant="outline" className="border-white text-white hover:bg-white/10 border-2">
              <Download className="mr-2 h-4 w-4" /> Download Market Report
            </Button>
          </div>
        </div>
      </div>

      {/* Market Stats */}
      <section className="border-b py-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-sky-600">0.12 €/kWh</p>
              <p className="text-sm text-slate-600">Avg. Price Today</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-sky-600">+15%</p>
              <p className="text-sm text-slate-600">Producer Earnings</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-sky-600">-22%</p>
              <p className="text-sm text-slate-600">Consumer Savings</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-sky-600">1.2 GWh</p>
              <p className="text-sm text-slate-600">Available Now</p>
            </div>
          </div>
        </div>
      </section>

      {/* Marketplace Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-[300px_1fr]">
            {/* Filters */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Filter className="mr-2 h-5 w-5" /> Filters
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium">Energy Type</label>
                    <Select defaultValue="all">
                      <SelectTrigger>
                        <SelectValue placeholder="Select energy type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Renewable</SelectItem>
                        <SelectItem value="solar">Solar Only</SelectItem>
                        <SelectItem value="wind">Wind Only</SelectItem>
                        <SelectItem value="hydro">Hydro Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">Location</label>
                    <Select defaultValue="all">
                      <SelectTrigger>
                        <SelectValue placeholder="Select location" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Locations</SelectItem>
                        <SelectItem value="local">Local Only (25km)</SelectItem>
                        <SelectItem value="regional">Regional</SelectItem>
                        <SelectItem value="national">National</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">Price Range (€/kWh)</label>
                    <Slider defaultValue={[0.08, 0.16]} max={0.3} step={0.01} />
                    <div className="mt-2 flex justify-between text-xs text-slate-500">
                      <span>0.00 €</span>
                      <span>0.15 €</span>
                      <span>0.30 €</span>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">Minimum Available Energy</label>
                    <Select defaultValue="any">
                      <SelectTrigger>
                        <SelectValue placeholder="Select minimum" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any Amount</SelectItem>
                        <SelectItem value="1">At least 1 kWh</SelectItem>
                        <SelectItem value="10">At least 10 kWh</SelectItem>
                        <SelectItem value="100">At least 100 kWh</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">Producer Rating</label>
                    <Select defaultValue="any">
                      <SelectTrigger>
                        <SelectValue placeholder="Select rating" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any Rating</SelectItem>
                        <SelectItem value="4">4+ Stars</SelectItem>
                        <SelectItem value="4.5">4.5+ Stars</SelectItem>
                        <SelectItem value="5">5 Stars Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full">Apply Filters</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="mr-2 h-5 w-5" /> Market Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 h-40 w-full rounded-md bg-slate-100"></div>
                  <p className="text-sm text-slate-600">
                    Prices are currently 8% lower than the monthly average. Good time to purchase energy.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" size="sm" className="w-full">
                    View Detailed Analytics
                  </Button>
                </CardFooter>
              </Card>
            </div>

            {/* Listings */}
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-2xl font-bold">Available Energy Listings</h2>
                <div className="flex items-center gap-4">
                  <Select defaultValue="recommended">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recommended">Recommended</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                      <SelectItem value="newest">Newest Listings</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input placeholder="Search listings..." className="w-[200px]" />
                </div>
              </div>

              <Tabs defaultValue="grid" className="w-full">
                <div className="flex justify-end">
                  <TabsList>
                    <TabsTrigger value="grid">Grid View</TabsTrigger>
                    <TabsTrigger value="list">List View</TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="grid" className="mt-6">
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {/* Listing 1 */}
                    <Card>
                      <CardHeader className="pb-4">
                        <div className="flex justify-between">
                          <Badge className="bg-green-600">Solar</Badge>
                          <span className="text-sm font-medium text-slate-500">5.0 ★★★★★</span>
                        </div>
                        <CardTitle className="mt-2">SunPower Residential</CardTitle>
                        <CardDescription>Local Producer • 12km away</CardDescription>
                      </CardHeader>
                      <CardContent className="pb-4">
                        <div className="mb-4 aspect-video overflow-hidden rounded-md bg-slate-100">
                          <Image
                            src="/placeholder.svg?height=200&width=300"
                            alt="Residential solar panels on modern home"
                            width={300}
                            height={200}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-slate-500">Price</p>
                            <p className="font-medium">0.11 €/kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Available</p>
                            <p className="font-medium">120 kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Min. Purchase</p>
                            <p className="font-medium">5 kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Delivery</p>
                            <p className="font-medium">Immediate</p>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button className="w-full">Purchase Energy</Button>
                      </CardFooter>
                    </Card>

                    {/* Listing 2 */}
                    <Card>
                      <CardHeader className="pb-4">
                        <div className="flex justify-between">
                          <Badge className="bg-blue-600">Wind</Badge>
                          <span className="text-sm font-medium text-slate-500">4.8 ★★★★★</span>
                        </div>
                        <CardTitle className="mt-2">WindCoop Community</CardTitle>
                        <CardDescription>Regional • 35km away</CardDescription>
                      </CardHeader>
                      <CardContent className="pb-4">
                        <div className="mb-4 aspect-video overflow-hidden rounded-md bg-slate-100">
                          <Image
                            src="/placeholder.svg?height=200&width=300"
                            alt="Wind turbines in rural landscape"
                            width={300}
                            height={200}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-slate-500">Price</p>
                            <p className="font-medium">0.09 €/kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Available</p>
                            <p className="font-medium">450 kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Min. Purchase</p>
                            <p className="font-medium">10 kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Delivery</p>
                            <p className="font-medium">Immediate</p>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button className="w-full">Purchase Energy</Button>
                      </CardFooter>
                    </Card>

                    {/* Listing 3 */}
                    <Card>
                      <CardHeader className="pb-4">
                        <div className="flex justify-between">
                          <Badge className="bg-green-600">Solar</Badge>
                          <span className="text-sm font-medium text-slate-500">4.9 ★★★★★</span>
                        </div>
                        <CardTitle className="mt-2">EcoSolar Commercial</CardTitle>
                        <CardDescription>Local • 8km away</CardDescription>
                      </CardHeader>
                      <CardContent className="pb-4">
                        <div className="mb-4 aspect-video overflow-hidden rounded-md bg-slate-100">
                          <Image
                            src="/placeholder.svg?height=200&width=300"
                            alt="Commercial building with solar panel array"
                            width={300}
                            height={200}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-slate-500">Price</p>
                            <p className="font-medium">0.10 €/kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Available</p>
                            <p className="font-medium">280 kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Min. Purchase</p>
                            <p className="font-medium">20 kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Delivery</p>
                            <p className="font-medium">Immediate</p>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button className="w-full">Purchase Energy</Button>
                      </CardFooter>
                    </Card>

                    {/* Listing 4 */}
                    <Card>
                      <CardHeader className="pb-4">
                        <div className="flex justify-between">
                          <Badge className="bg-cyan-600">Hydro</Badge>
                          <span className="text-sm font-medium text-slate-500">4.7 ★★★★★</span>
                        </div>
                        <CardTitle className="mt-2">RiverPower Micro-Hydro</CardTitle>
                        <CardDescription>Regional • 42km away</CardDescription>
                      </CardHeader>
                      <CardContent className="pb-4">
                        <div className="mb-4 aspect-video overflow-hidden rounded-md bg-slate-100">
                          <Image
                            src="/placeholder.svg?height=200&width=300"
                            alt="Small hydroelectric power station"
                            width={300}
                            height={200}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-slate-500">Price</p>
                            <p className="font-medium">0.12 €/kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Available</p>
                            <p className="font-medium">180 kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Min. Purchase</p>
                            <p className="font-medium">10 kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Delivery</p>
                            <p className="font-medium">Immediate</p>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button className="w-full">Purchase Energy</Button>
                      </CardFooter>
                    </Card>

                    {/* Listing 5 */}
                    <Card>
                      <CardHeader className="pb-4">
                        <div className="flex justify-between">
                          <Badge className="bg-green-600">Solar</Badge>
                          <span className="text-sm font-medium text-slate-500">4.6 ★★★★★</span>
                        </div>
                        <CardTitle className="mt-2">SunShare Community</CardTitle>
                        <CardDescription>Local • 15km away</CardDescription>
                      </CardHeader>
                      <CardContent className="pb-4">
                        <div className="mb-4 aspect-video overflow-hidden rounded-md bg-slate-100">
                          <Image
                            src="/placeholder.svg?height=200&width=300"
                            alt="Community solar farm with multiple arrays"
                            width={300}
                            height={200}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-slate-500">Price</p>
                            <p className="font-medium">0.11 €/kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Available</p>
                            <p className="font-medium">320 kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Min. Purchase</p>
                            <p className="font-medium">5 kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Delivery</p>
                            <p className="font-medium">Immediate</p>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button className="w-full">Purchase Energy</Button>
                      </CardFooter>
                    </Card>

                    {/* Listing 6 */}
                    <Card>
                      <CardHeader className="pb-4">
                        <div className="flex justify-between">
                          <Badge className="bg-blue-600">Wind</Badge>
                          <span className="text-sm font-medium text-slate-500">4.8 ★★★★★</span>
                        </div>
                        <CardTitle className="mt-2">OffshoreWind Collective</CardTitle>
                        <CardDescription>National • 120km away</CardDescription>
                      </CardHeader>
                      <CardContent className="pb-4">
                        <div className="mb-4 aspect-video overflow-hidden rounded-md bg-slate-100">
                          <Image
                            src="/placeholder.svg?height=200&width=300"
                            alt="Offshore wind turbines in ocean"
                            width={300}
                            height={200}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-slate-500">Price</p>
                            <p className="font-medium">0.08 €/kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Available</p>
                            <p className="font-medium">1200 kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Min. Purchase</p>
                            <p className="font-medium">50 kWh</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Delivery</p>
                            <p className="font-medium">Immediate</p>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button className="w-full">Purchase Energy</Button>
                      </CardFooter>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="list" className="mt-6">
                  <div className="space-y-4">
                    {/* List View Listing 1 */}
                    <Card>
                      <div className="flex flex-col p-4 md:flex-row md:items-center md:gap-6">
                        <div className="mb-4 h-40 w-full overflow-hidden rounded-md bg-slate-100 md:mb-0 md:h-32 md:w-48">
                          <Image
                            src="/placeholder.svg?height=200&width=300"
                            alt="Residential solar panels on modern home"
                            width={300}
                            height={200}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="mb-2 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Badge className="bg-green-600">Solar</Badge>
                              <h3 className="font-semibold">SunPower Residential</h3>
                            </div>
                            <span className="text-sm font-medium text-slate-500">5.0 ★★★★★</span>
                          </div>
                          <p className="mb-2 text-sm text-slate-500">Local Producer • 12km away</p>
                          <div className="mb-4 grid grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-slate-500">Price</p>
                              <p className="font-medium">0.11 €/kWh</p>
                            </div>
                            <div>
                              <p className="text-slate-500">Available</p>
                              <p className="font-medium">120 kWh</p>
                            </div>
                            <div>
                              <p className="text-slate-500">Min. Purchase</p>
                              <p className="font-medium">5 kWh</p>
                            </div>
                            <div>
                              <p className="text-slate-500">Delivery</p>
                              <p className="font-medium">Immediate</p>
                            </div>
                          </div>
                        </div>
                        <div className="md:w-32">
                          <Button className="w-full">Purchase</Button>
                        </div>
                      </div>
                    </Card>

                    {/* List View Listing 2 */}
                    <Card>
                      <div className="flex flex-col p-4 md:flex-row md:items-center md:gap-6">
                        <div className="mb-4 h-40 w-full overflow-hidden rounded-md bg-slate-100 md:mb-0 md:h-32 md:w-48">
                          <Image
                            src="/placeholder.svg?height=200&width=300"
                            alt="Wind turbines in rural landscape"
                            width={300}
                            height={200}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="mb-2 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Badge className="bg-blue-600">Wind</Badge>
                              <h3 className="font-semibold">WindCoop Community</h3>
                            </div>
                            <span className="text-sm font-medium text-slate-500">4.8 ★★★★★</span>
                          </div>
                          <p className="mb-2 text-sm text-slate-500">Regional • 35km away</p>
                          <div className="mb-4 grid grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-slate-500">Price</p>
                              <p className="font-medium">0.09 €/kWh</p>
                            </div>
                            <div>
                              <p className="text-slate-500">Available</p>
                              <p className="font-medium">450 kWh</p>
                            </div>
                            <div>
                              <p className="text-slate-500">Min. Purchase</p>
                              <p className="font-medium">10 kWh</p>
                            </div>
                            <div>
                              <p className="text-slate-500">Delivery</p>
                              <p className="font-medium">Immediate</p>
                            </div>
                          </div>
                        </div>
                        <div className="md:w-32">
                          <Button className="w-full">Purchase</Button>
                        </div>
                      </div>
                    </Card>

                    {/* List View Listing 3 */}
                    <Card>
                      <div className="flex flex-col p-4 md:flex-row md:items-center md:gap-6">
                        <div className="mb-4 h-40 w-full overflow-hidden rounded-md bg-slate-100 md:mb-0 md:h-32 md:w-48">
                          <Image
                            src="/placeholder.svg?height=200&width=300"
                            alt="Commercial building with solar panel array"
                            width={300}
                            height={200}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="mb-2 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Badge className="bg-green-600">Solar</Badge>
                              <h3 className="font-semibold">EcoSolar Commercial</h3>
                            </div>
                            <span className="text-sm font-medium text-slate-500">4.9 ★★★★★</span>
                          </div>
                          <p className="mb-2 text-sm text-slate-500">Local • 8km away</p>
                          <div className="mb-4 grid grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-slate-500">Price</p>
                              <p className="font-medium">0.10 €/kWh</p>
                            </div>
                            <div>
                              <p className="text-slate-500">Available</p>
                              <p className="font-medium">280 kWh</p>
                            </div>
                            <div>
                              <p className="text-slate-500">Min. Purchase</p>
                              <p className="font-medium">20 kWh</p>
                            </div>
                            <div>
                              <p className="text-slate-500">Delivery</p>
                              <p className="font-medium">Immediate</p>
                            </div>
                          </div>
                        </div>
                        <div className="md:w-32">
                          <Button className="w-full">Purchase</Button>
                        </div>
                      </div>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="mt-8 flex justify-center">
                <Button variant="outline" className="mx-auto">
                  Load More Listings
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-sky-800 to-sky-600 py-12 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-2xl font-bold md:text-3xl">Ready to Start Trading?</h2>
          <p className="mx-auto mb-6 max-w-2xl">
            Join thousands of users already trading renewable energy on our secure blockchain platform.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/registration">
              <Button className="bg-yellow-400 text-slate-900 hover:bg-yellow-300">Create Account</Button>
            </Link>
            <Button variant="outline" className="border-white text-white hover:bg-white/10 border-2">
              Learn More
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


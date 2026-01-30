import Link from "next/link"
import { Send, Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function RegistrationPage() {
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

      {/* Registration Content */}
      <div className="flex-1 bg-slate-50 py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 text-center">
              <h1 className="mb-2 text-3xl font-bold text-slate-800 md:text-4xl">Join SolarChain</h1>
              <p className="text-slate-600">
                Create your account to start trading renewable energy on our blockchain platform
              </p>
            </div>

            <Tabs defaultValue="consumer" className="mx-auto">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="consumer">Register as Consumer</TabsTrigger>
                <TabsTrigger value="producer">Register as Producer</TabsTrigger>
              </TabsList>

              <TabsContent value="consumer" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Consumer Registration</CardTitle>
                    <CardDescription>
                      Create an account to purchase clean, renewable energy directly from local producers
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="first-name">First Name</Label>
                        <Input id="first-name" placeholder="Enter your first name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="last-name">Last Name</Label>
                        <Input id="last-name" placeholder="Enter your last name" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="Enter your email address" />
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" placeholder="Create a password" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="confirm-password">Confirm Password</Label>
                        <Input id="confirm-password" type="password" placeholder="Confirm your password" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Address</Label>
                      <Input id="address" placeholder="Enter your street address" />
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                      <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input id="city" placeholder="City" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="postal-code">Postal Code</Label>
                        <Input id="postal-code" placeholder="Postal code" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="country">Country</Label>
                        <Select>
                          <SelectTrigger id="country">
                            <SelectValue placeholder="Select country" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="at">Austria</SelectItem>
                            <SelectItem value="de">Germany</SelectItem>
                            <SelectItem value="fr">France</SelectItem>
                            <SelectItem value="it">Italy</SelectItem>
                            <SelectItem value="es">Spain</SelectItem>
                            <SelectItem value="ch">Switzerland</SelectItem>
                            <SelectItem value="uk">United Kingdom</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="consumption">Estimated Monthly Consumption (kWh)</Label>
                      <Select>
                        <SelectTrigger id="consumption">
                          <SelectValue placeholder="Select consumption range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="small">Small (100-300 kWh)</SelectItem>
                          <SelectItem value="medium">Medium (300-600 kWh)</SelectItem>
                          <SelectItem value="large">Large (600-1000 kWh)</SelectItem>
                          <SelectItem value="xl">Very Large (1000+ kWh)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox id="terms" />
                      <label
                        htmlFor="terms"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        I agree to the{" "}
                        <Link href="#" className="text-sky-600 hover:underline">
                          terms of service
                        </Link>{" "}
                        and{" "}
                        <Link href="#" className="text-sky-600 hover:underline">
                          privacy policy
                        </Link>
                      </label>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full">Create Consumer Account</Button>
                  </CardFooter>
                </Card>
              </TabsContent>

              <TabsContent value="producer" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Producer Registration</CardTitle>
                    <CardDescription>
                      Register as an energy producer to sell your surplus renewable energy directly to consumers
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="producer-type">Producer Type</Label>
                        <Select>
                          <SelectTrigger id="producer-type">
                            <SelectValue placeholder="Select producer type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="individual">Individual</SelectItem>
                            <SelectItem value="business">Business</SelectItem>
                            <SelectItem value="community">Community Project</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="producer-name">Name / Business Name</Label>
                        <Input id="producer-name" placeholder="Enter name or business name" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="producer-email">Email Address</Label>
                      <Input id="producer-email" type="email" placeholder="Enter your email address" />
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="producer-password">Password</Label>
                        <Input id="producer-password" type="password" placeholder="Create a password" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="producer-confirm-password">Confirm Password</Label>
                        <Input id="producer-confirm-password" type="password" placeholder="Confirm your password" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="producer-address">Installation Address</Label>
                      <Input id="producer-address" placeholder="Enter the address of your energy installation" />
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                      <div className="space-y-2">
                        <Label htmlFor="producer-city">City</Label>
                        <Input id="producer-city" placeholder="City" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="producer-postal-code">Postal Code</Label>
                        <Input id="producer-postal-code" placeholder="Postal code" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="producer-country">Country</Label>
                        <Select>
                          <SelectTrigger id="producer-country">
                            <SelectValue placeholder="Select country" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="at">Austria</SelectItem>
                            <SelectItem value="de">Germany</SelectItem>
                            <SelectItem value="fr">France</SelectItem>
                            <SelectItem value="it">Italy</SelectItem>
                            <SelectItem value="es">Spain</SelectItem>
                            <SelectItem value="ch">Switzerland</SelectItem>
                            <SelectItem value="uk">United Kingdom</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="energy-type">Energy Type</Label>
                        <Select>
                          <SelectTrigger id="energy-type">
                            <SelectValue placeholder="Select energy type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="solar">Solar</SelectItem>
                            <SelectItem value="wind">Wind</SelectItem>
                            <SelectItem value="hydro">Hydro</SelectItem>
                            <SelectItem value="biomass">Biomass</SelectItem>
                            <SelectItem value="geothermal">Geothermal</SelectItem>
                            <SelectItem value="mixed">Mixed Renewable</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="capacity">Installation Capacity (kW)</Label>
                        <Input id="capacity" type="number" placeholder="Enter capacity in kW" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="installation-date">Installation Date</Label>
                      <Input id="installation-date" type="date" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="meter-id">Smart Meter ID (if available)</Label>
                      <Input id="meter-id" placeholder="Enter your smart meter ID" />
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox id="producer-terms" />
                      <label
                        htmlFor="producer-terms"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        I agree to the{" "}
                        <Link href="#" className="text-sky-600 hover:underline">
                          terms of service
                        </Link>{" "}
                        and{" "}
                        <Link href="#" className="text-sky-600 hover:underline">
                          privacy policy
                        </Link>
                      </label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox id="certification" />
                      <label
                        htmlFor="certification"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        I certify that all information provided is accurate and that my installation complies with local
                        regulations
                      </label>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full">Create Producer Account</Button>
                  </CardFooter>
                </Card>
              </TabsContent>
            </Tabs>

            <div className="mt-8 text-center">
              <p className="text-slate-600">
                Already have an account?{" "}
                <Link href="/login" className="font-medium text-sky-600 hover:underline">
                  Log in here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-800">Why Join SolarChain?</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sky-100">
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
                  className="text-sky-600"
                >
                  <path d="M12 2v8" />
                  <path d="m4.93 10.93 1.41 1.41" />
                  <path d="M2 18h2" />
                  <path d="M20 18h2" />
                  <path d="m19.07 10.93-1.41 1.41" />
                  <path d="M22 22H2" />
                  <path d="m8 6 4-4 4 4" />
                  <path d="M16 18a4 4 0 0 0-8 0" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-slate-800">Clean Energy Access</h3>
              <p className="text-slate-600">
                Access 100% renewable energy directly from local producers, reducing your carbon footprint while
                supporting sustainable energy production.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sky-100">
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
                  className="text-sky-600"
                >
                  <path d="M12 2v20" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-slate-800">Cost Savings</h3>
              <p className="text-slate-600">
                Consumers save on energy bills while producers earn more for their surplus energy by cutting out the
                middleman and trading directly.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sky-100">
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
                  className="text-sky-600"
                >
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-slate-800">Secure Blockchain Technology</h3>
              <p className="text-slate-600">
                Every transaction is secured by blockchain technology, ensuring transparency, immutability, and trust
                between all parties.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-800">How It Works</h2>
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
                      <h3 className="mb-2 text-xl font-semibold text-slate-800">Create Your Account</h3>
                      <p className="text-slate-600">
                        Register as either a consumer or producer. Fill in your details and verify your account to get
                        started.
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
                      <h3 className="mb-2 text-xl font-semibold text-slate-800">Connect Your Smart Meter</h3>
                      <p className="text-slate-600">
                        For producers, connect your smart meter to our platform to track your energy production in
                        real-time.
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
                      <h3 className="mb-2 text-xl font-semibold text-slate-800">Browse the Marketplace</h3>
                      <p className="text-slate-600">
                        Consumers can browse available energy listings from various producers and choose the best
                        options.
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
                      <span className="text-xl font-bold">4</span>
                    </div>
                    <div className="pt-3 md:w-full md:pl-16 md:pr-8">
                      <h3 className="mb-2 text-xl font-semibold text-slate-800">Trade Energy Securely</h3>
                      <p className="text-slate-600">
                        Complete transactions using our secure blockchain platform, with smart contracts ensuring fair
                        and transparent trades.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="relative flex md:justify-between">
                  <div className="flex md:w-1/2">
                    <div className="relative z-10 mr-4 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-sky-600 text-white md:absolute md:left-1/2 md:-ml-8">
                      <span className="text-xl font-bold">5</span>
                    </div>
                    <div className="pt-3 md:w-full md:pl-16 md:pr-8">
                      <h3 className="mb-2 text-xl font-semibold text-slate-800">Track & Manage Your Energy</h3>
                      <p className="text-slate-600">
                        Monitor your energy production or consumption, track your savings, and manage your transactions
                        through our intuitive dashboard.
                      </p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-800">Frequently Asked Questions</h2>
          <div className="mx-auto max-w-3xl space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <span className="mr-2 flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                    <Check className="h-4 w-4" />
                  </span>
                  How do I get paid as a producer?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  As a producer, you'll receive payments directly to your SolarChain wallet. You can then withdraw funds
                  to your bank account or convert to SLC tokens for use within the platform ecosystem.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <span className="mr-2 flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                    <Check className="h-4 w-4" />
                  </span>
                  What equipment do I need as a producer?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  You'll need a renewable energy source (solar panels, wind turbine, etc.), a smart meter compatible
                  with our platform, and an internet connection. Our team can help you determine if your current setup
                  is compatible.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <span className="mr-2 flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                    <Check className="h-4 w-4" />
                  </span>
                  How is the energy physically delivered to consumers?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  The energy is delivered through the existing power grid. Our blockchain platform tracks the energy
                  production and consumption, ensuring that the amount of renewable energy you purchase is fed into the
                  grid and allocated to your account.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <span className="mr-2 flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                    <Check className="h-4 w-4" />
                  </span>
                  Are there any fees for using the platform?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  SolarChain charges a small transaction fee of 2% on each energy trade. This fee is significantly lower
                  than traditional energy providers' markups, allowing both producers and consumers to benefit
                  financially.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <span className="mr-2 flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                    <Check className="h-4 w-4" />
                  </span>
                  Is my data secure on the platform?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Yes, we use advanced encryption and blockchain technology to secure all user data and transactions.
                  Your personal information is protected according to GDPR and other relevant data protection
                  regulations.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-sky-800 to-sky-600 py-12 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-2xl font-bold md:text-3xl">Ready to Join the Renewable Energy Revolution?</h2>
          <p className="mx-auto mb-6 max-w-2xl">
            Create your account today and start trading clean energy on our secure blockchain platform.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="bg-yellow-400 text-slate-900 hover:bg-yellow-300">Create Account Now</Button>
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


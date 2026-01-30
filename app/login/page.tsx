import Image from "next/image"
import Link from "next/link"
import { Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

export default function LoginPage() {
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

      {/* Login Content */}
      <div className="flex flex-1 items-center justify-center bg-slate-50 py-12">
        <div className="container px-4">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
            <div className="flex flex-col justify-center">
              <div className="mb-6">
                <h1 className="mb-2 text-3xl font-bold text-slate-800 md:text-4xl">Welcome Back</h1>
                <p className="text-slate-600">
                  Log in to your SolarChain account to access the renewable energy marketplace
                </p>
              </div>

              <div className="mb-8 hidden md:block">
                <Image
                  src="/placeholder.svg?height=400&width=500"
                  alt="Solar panels on a modern home with digital energy flow visualization"
                  width={500}
                  height={400}
                  className="rounded-lg"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <span className="text-slate-700">Access real-time energy trading</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <span className="text-slate-700">Monitor your energy production or consumption</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <span className="text-slate-700">Manage your SLC tokens and transactions</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <Card className="w-full max-w-md">
                <CardHeader>
                  <CardTitle>Log In</CardTitle>
                  <CardDescription>Enter your credentials to access your account</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="Enter your email" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">Password</Label>
                      <Link href="#" className="text-sm text-sky-600 hover:underline">
                        Forgot password?
                      </Link>
                    </div>
                    <Input id="password" type="password" placeholder="Enter your password" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="remember" />
                    <label
                      htmlFor="remember"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Remember me
                    </label>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-4">
                  <Button className="w-full">Log In</Button>
                  <div className="text-center text-sm">
                    Don't have an account?{" "}
                    <Link href="/registration" className="font-medium text-sky-600 hover:underline">
                      Register here
                    </Link>
                  </div>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Telegram Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button className="h-14 w-14 rounded-full bg-sky-500 p-0 shadow-lg hover:bg-sky-600">
          <Send className="h-6 w-6 text-white" />
        </Button>
      </div>
    </div>
  )
}


"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import ProfileMenu from "./ProfileMenu"
import NotificationsMenu from "./NotificationsMenu"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


export function ModeToggle() {
  const { setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="cursor-pointer bg-gradient-to-r from-violet-500 via-pink-500 to-yellow-500" variant="default" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem className="cursor-pointer" onClick={() => setTheme("light")}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer" onClick={() => setTheme("dark")}>
          Dark
        </DropdownMenuItem>
        {/* <DropdownMenuItem className="cursor-pointer" onClick={() => setTheme("system")}>
          System
        </DropdownMenuItem> */}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}


const Navbar = () => {
  const router = useRouter()
  const pathname = usePathname()
  const isDashboard = pathname?.includes('dashboard')

  return (
    <nav className="w-full h-[60px] px-4 flex items-center justify-between 
  bg-zinc-100/60 dark:bg-zinc-900/60 
  border-b border-zinc-300 dark:border-zinc-700 
  shadow-md backdrop-blur-md">
        <h1 
          onClick={(e) => {
            e.stopPropagation();
            router.push("/");
          }} 
          className="text-2xl font-bold bg-gradient-to-r from-violet-500 via-pink-500 to-yellow-500 bg-clip-text text-transparent cursor-pointer flex items-center"
        >
          <span className="mt-1">
          <svg
  xmlns="http://www.w3.org/2000/svg"
  width="26"
  height="26"
  viewBox="0 0 24 24"
  fill="none"
  stroke="url(#gradient)"
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round"
  className="lucide lucide-square-check-big"
>
  <defs>
    <linearGradient id="gradient" x1="0" y1="0" x2="100%" y2="0">
      <stop offset="0%" stopColor="#8b5cf6" />   {/* violet-500 */}
      <stop offset="50%" stopColor="#ec4899" />  {/* pink-500 */}
      <stop offset="100%" stopColor="#facc15" /> {/* yellow-500 */}
    </linearGradient>
  </defs>
  <path d="M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344" />
  <path d="m9 11 3 3L22 4" />
</svg>

</span>

          Tasky
        </h1>
        <div className="flex items-center gap-2">
          <ModeToggle />
          {isDashboard ? (
            <div className="flex items-center gap-2">
              <NotificationsMenu />
              <ProfileMenu />
            </div>
          ) : (
            <>
              <Button 
                className="cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  router.push("/signup");
                }}
              >
                Signup
              </Button>
              <Button 
                className="cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  router.push("/login");
                }}
              >
                Login
              </Button>
            </>
          )}
        </div>
    </nav>
  )
}

export default Navbar
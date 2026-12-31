

import Link from "next/link";
import { Menu, Search, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/Theme-toggle";
import { auth } from "../../../../auth";
import Image from "next/image";

export default async function Navbar() {

  const session = await auth()

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-tight">
          GitScope <span className="text-green-500">•</span>
        </Link>

        {/* Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition">
            Home
          </Link>
          <Link href="/collection" className="text-sm text-muted-foreground hover:text-foreground transition">
            Collection
          </Link>
          <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition">
            About
          </Link>
          <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition">
            Contact
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
         
          {session ? <div className="flex justify-center items-center gap-3 " ><img className="h-10 rounded border-1 border-foreground" src={session.user.image} alt="ProfilePic" /><h2>{session.user.name}</h2> </div> :  
          <Button asChild className="hidden  sm:flex gap-2 rounded-full px-5">
            <Link href="/login" className="flex gap-1 items-center">
              <UserRound className="h-4 w-4" />
              Login
            </Link>
          </Button>}



          {/* Mobile menu icon */}
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          {/* <ThemeToggle /> */}
          <ThemeToggle/>
        </div>

      </div>
    </nav>
  );
}

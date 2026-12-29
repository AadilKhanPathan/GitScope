"use client";


import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";

export function ThemeToggle() {
  return (
    <div className="flex justify-center p-6">
      <AnimatedThemeToggler variant="circle" />
    </div>
  )
}
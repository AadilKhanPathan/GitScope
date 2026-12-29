import { Geist, Geist_Mono, Poppins } from "next/font/google";
import { ThemeProvider } from "@/components/Theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "GitScope - GitHub Profile Analyzer",
    template: "%s | GitScope",
  },

  description:
    "Analyze GitHub profiles, repositories, contributions, and developer activity with GitScope.",
  keywords: [
    "GitHub analyzer",
    "GitHub profile analyzer",
    "GitHub statistics",
    "GitHub contributions",
    "Github repositories analysis",
  ],
  metadataBase: new URL("https://gitscope.in"),
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} h-full antialiased`}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

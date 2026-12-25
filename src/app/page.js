import GridBackgroundDemo from '@/components/grid-background-demo'
import { ThemeToggle } from '@/components/Theme-toggle'
import Navbar from './component/Navbar'

export default function page() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">

      {/* <BackgroundRippleEffect /> */}

<Navbar/>
      {/* <div className="absolute right-6 top-6 z-50">
        <ThemeToggle />
      </div> */}
           <GridBackgroundDemo>
        <div className="text-center space-y-4 z-20">
          <h1 className="text-4xl font-bold text-foreground sm:text-6xl">
            GitHub Profile Analyzer
          </h1> 

          <p className="text-muted-foreground text-lg">
            Analyze your GitHub profile and discover your coding statistics.
          </p>
        </div>
      </GridBackgroundDemo>

    </main>
  )
}

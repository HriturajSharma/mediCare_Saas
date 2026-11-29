import HeroSection from '../Home/HeroSection'
import Header from "./Header"

function MainLayout () {
  return (
    <div className='flex min-h-screen flex-col'>
      <Header />
      <main className='flex-1'>
        <HeroSection />
      </main>
    </div>
  )
}

export default MainLayout

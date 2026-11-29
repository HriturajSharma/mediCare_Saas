import HeroSection from '../Home/HeroSection'
import OurDepartment from '../Home/OurDepartment'
import Header from "./Header"

function MainLayout () {
  return (
    <div className='flex min-h-screen flex-col'>
      <Header />
      <main className='flex-1'>
        <HeroSection />
        <OurDepartment />
      </main>
    </div>
  )
}

export default MainLayout

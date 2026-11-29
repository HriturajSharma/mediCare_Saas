import { Search, Stethoscope } from 'lucide-react'
import Button from '../common/Button'

function Header () {
  return (
    <header className='sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur'>
      <div className='mx-auto flex h-18 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8'>
        <a
          href='#'
          className='flex shrink-0 items-center gap-3'
          aria-label='MediCare home'
        >
          <div className='flex size-10 items-center justify-center rounded-xl bg-primary text-white shadow-sm'>
            <Stethoscope className='size-6' aria-hidden='true' />
          </div>
          <div className='hidden flex-col sm:flex'>
            <span className='text-lg font-bold leading-tight text-primary'>
              MediCare
            </span>
            <span className='text-xs font-normal text-slate-500'>
              Your Health, Our Priority
            </span>
          </div>
        </a>

        <form
          role='search'
          className='mx-auto flex w-full max-w-md items-center'
          onSubmit={event => event.preventDefault()}
        >
          <label htmlFor='header-search' className='sr-only'>
            Search
          </label>
          <div className='relative w-full'>
            <Search
              className='pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400'
              aria-hidden='true'
            />
            <input
              id='header-search'
              type='search'
              placeholder='Search doctors, services...'
              className='h-10 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-700 outline-none transition-shadow placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20'
            />
          </div>
        </form>

        <nav aria-label='Main navigation' className='hidden lg:block'>
          <ul className='flex items-center gap-6'>
            <li>
              <a
                className='text-sm font-medium text-slate-700 transition-colors hover:text-primary'
                href='#'
              >
                About
              </a>
            </li>
            <li>
              <a
                className='text-sm font-medium text-slate-700 transition-colors hover:text-primary'
                href='#'
              >
                Services
              </a>
            </li>
            <li>
              <a
                className='text-sm font-medium text-slate-700 transition-colors hover:text-primary'
                href='#'
              >
                Departments
              </a>
            </li>
            <li>
              <a
                className='text-sm font-medium text-slate-700 transition-colors hover:text-primary'
                href='#'
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <div className='shrink-0'>
          <Button size='sm'>Login</Button>
        </div>
      </div>
    </header>
  )
}

export default Header

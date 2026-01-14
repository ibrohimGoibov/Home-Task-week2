'use client'
import { Provider } from 'react-redux'
import { ReduxProvider } from './store/provider'
import { store } from './store/store'
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import Link from 'next/link'
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          <div className="flex items-center gap-[10px] p-[10px] text-[18px]">
          <AnimatedThemeToggler className='p-[10px]' />
          <Link href='/jotai'>Jotai</Link>
          <Link href={'/'}>RTK query</Link>
          </div>
          {children}
          </Provider>
      </body>
    </html>
  )
}
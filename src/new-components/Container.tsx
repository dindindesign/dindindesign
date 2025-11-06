import { forwardRef } from 'react'

export const Container = forwardRef<
  React.ElementRef<'div'>,
  React.ComponentPropsWithoutRef<'div'>
>(function Container({ children }) {
  return (
    <div className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8">
      {children}
    </div>
  )
})

import { type ButtonHTMLAttributes } from 'react'

import { type RecipeVariants } from '@vanilla-extract/recipes'

import { cn } from '@/lib/utils'

import { button } from './Button.css'

type ButtonVariants = NonNullable<RecipeVariants<typeof button>>

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariants['variant']
  size?: ButtonVariants['size']
  fullWidth?: ButtonVariants['fullWidth']
  asChild?: boolean
}

export const Button = ({ className, variant, size, fullWidth, ...props }: ButtonProps) => {
  const buttonClassName = button({
    variant: variant as never,
    size: size as never,
    fullWidth: fullWidth as never,
  })
  return <button className={cn(buttonClassName, className)} {...props} />
}

Button.displayName = 'Button'

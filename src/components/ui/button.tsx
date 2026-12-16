import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-md px-5 text-[0.95rem] font-semibold transition-[transform,background-color,color,border-color,box-shadow] duration-150 ease-out active:translate-y-px disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-3 focus-visible:outline-offset-3 [&_svg]:size-[1.1em] [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-brand text-white shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_1px_2px_rgba(8,40,90,0.35)] hover:bg-brand-strong hover:-translate-y-px',
        outline: 'border border-line bg-surface text-ink hover:border-brand hover:text-brand-strong hover:-translate-y-px',
        night: 'bg-white text-night hover:bg-brand-soft hover:-translate-y-px',
        ghostNight: 'border border-night-line bg-transparent text-on-night hover:border-on-night-muted hover:bg-white/5',
        link: 'min-h-0 px-0 text-brand-strong underline underline-offset-4 hover:text-ink',
      },
      size: {
        default: 'h-11 py-2',
        sm: 'h-10 min-h-10 px-4 text-sm',
        lg: 'h-12 min-h-12 px-6 text-base',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { buttonVariants };

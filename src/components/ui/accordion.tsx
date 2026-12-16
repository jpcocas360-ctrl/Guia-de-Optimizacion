import * as React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return <AccordionPrimitive.Item className={cn('border-b border-line last:border-b-0', className)} {...props} />;
}

export function AccordionTrigger({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          'group flex min-h-11 w-full flex-1 items-center justify-between gap-4 py-4 text-left text-[1.05rem] font-semibold transition-colors hover:text-brand-strong [&[data-state=open]>svg]:rotate-45',
          className,
        )}
        {...props}
      >
        {children}
        <Plus className="size-5 shrink-0 text-muted transition-transform duration-200 group-hover:text-brand-strong" aria-hidden="true" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      className="overflow-hidden text-[0.98rem] leading-relaxed text-muted data-[state=open]:animate-[acc-down_200ms_ease-out] data-[state=closed]:animate-[acc-up_180ms_ease-in] motion-reduce:animate-none"
      {...props}
    >
      <div className={cn('pb-5 pr-8', className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}

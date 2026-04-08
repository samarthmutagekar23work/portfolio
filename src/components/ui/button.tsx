import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg font-medium text-sm whitespace-nowrap transition-all outline-none select-none focus-visible:ring-2 focus-visible:ring-[#D4522A]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-[#D4522A] text-[#FAF9F6] hover:bg-[#D4522A]/90",
        outline:
          "border border-[#E5E1D8] text-[#1A1916] hover:border-[#D4522A]",
        ghost:
          "text-[#7A7570] hover:text-[#1A1916] hover:bg-[#F4F2EE]",
        secondary:
          "bg-[#F4F2EE] text-[#1A1916] hover:bg-[#F0EDE6]",
        destructive:
          "bg-[#D4522A]/10 text-[#D4522A] hover:bg-[#D4522A]/20",
        link: "text-[#D4522A] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 gap-1.5 px-5",
        xs: "h-7 text-xs px-3",
        sm: "h-8 text-sm px-4",
        lg: "h-12 text-base px-7 gap-2",
        xl: "h-14 text-lg px-8 gap-2",
        icon: "size-10",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

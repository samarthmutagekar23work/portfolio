import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex h-5 items-center justify-center rounded px-2 text-[10px] font-mono uppercase tracking-[0.08em] transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#D4522A]/10 text-[#D4522A]",
        secondary: "bg-[#F4F2EE] text-[#7A7570]",
        running: "bg-[#2E6E52]/10 text-[#2E6E52]",
        failed: "bg-[#D4522A]/10 text-[#D4522A]",
        pending: "bg-[#7A7570]/10 text-[#7A7570]",
        destructive: "bg-[#D4522A]/10 text-[#D4522A]",
        outline: "border border-[#E5E1D8] text-[#7A7570]",
        ghost: "text-[#7A7570]",
        link: "text-[#D4522A] underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }

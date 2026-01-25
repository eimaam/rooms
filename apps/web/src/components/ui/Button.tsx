import { cn } from "@/lib/utils";
import { Button as AntButton } from "antd";
import type { ButtonProps as AntButtonProps } from "antd";
import { cva, type VariantProps } from "class-variance-authority";
import React from 'react';
import { forwardRef } from "react";
import { motion } from 'motion/react';

const MotionAntButton = motion(AntButton) as any;

const buttonStyles = cva(
  "!bg-transparent !shadow-none !flex !items-center !rounded-lg !justify-center !gap-2 !font-medium !transition-colors focus:!outline-none focus:!ring-2 focus:ring-ring focus-visible:outline-hidden focus:ring-offset-2 disabled:pointer-events-none disabled:!cursor-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border !bg-primary !text-white hover:!bg-primary-dark",
        destructive: "!bg-status-danger !text-white hover:!bg-status-danger/90",
        outline:
          "!border !border-secondary-dark !bg-transparent !text-content-body hover:!bg-secondary hover:!text-content-heading",
        secondary: "!bg-secondary !text-content-body hover:!bg-secondary-dark",
        ghost: "focus:ring-0! focus:outline-none! focus:border-0! border-none! hover:!bg-secondary !text-content-body",
        link: "focus:ring-0! !text-primary !border-none !shadow-none underline-offset-4 hover:underline",
        filled: "!bg-secondary-dark !text-content-body hover:!bg-secondary-dark/90",
      },
      size: {
        default: "!min-h-8.5 !px-4 !py-2",
        sm: "!h-8 !px-3 !text-xs",
        lg: "h-10! px-6 md:!h-12 md:!px-8 text-sm! md:text-base!",
        icon: "!h-10 !w-10",
      },
      fullWidth: {
        true: "w-full",
        false: "w-auto",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      fullWidth: false,
    },
  },
);

interface ButtonProps
  extends Omit<AntButtonProps, 'size' | 'variant'>,
  VariantProps<typeof buttonStyles> {
  className?: string;
  icon?: React.ReactNode;
  htmlType?: "button" | "submit" | "reset";
  animate?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      icon,
      htmlType = "button",
      children,
      animate = true,
      ...props
    },
    ref,
  ) => {
    const antSize = size === "sm" ? "small" : size === "lg" ? "large" : "middle";

    // Only animate if enabled and not disabled
    const shouldAnimate = animate && !props.disabled && !props.loading;

    return (
      <MotionAntButton
        className={cn(
          buttonStyles({ variant, size, fullWidth, className }),
        )}
        size={antSize}
        icon={icon}
        htmlType={htmlType}
        ref={ref}
        {...props}
        whileHover={shouldAnimate ? "hover" : undefined}
        whileTap={shouldAnimate ? "tap" : undefined}
        style={variant === 'default' && shouldAnimate ? { position: 'relative', overflow: 'hidden' } : {}}
      >
        {children}
      </MotionAntButton>
    );
  },
);

Button.displayName = "Button";

export { Button, buttonStyles as buttonVariants };
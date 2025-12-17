import { clsx, type ClassValue } from 'clsx';

/**
 * Utility function for combining class names with conditional logic
 * Based on the popular `cn` utility from shadcn/ui
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Creates a variant-based class name builder
 * Useful for component variants with consistent naming patterns
 */
export function createVariants<T extends Record<string, Record<string, string>>>(
  base: string,
  variants: T
) {
  return (props: {
    [K in keyof T]?: keyof T[K];
  } & { className?: string }) => {
    const variantClasses = Object.entries(variants)
      .map(([key, values]) => {
        const value = props[key as keyof typeof props];
        return value ? values[value as string] : '';
      })
      .filter(Boolean);

    return cn(base, ...variantClasses, props.className);
  };
}
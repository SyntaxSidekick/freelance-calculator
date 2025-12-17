import { breakpoints } from '../tokens';

/**
 * Responsive utility functions for consistent breakpoint usage
 */

export const mediaQuery = {
  sm: `@media (min-width: ${breakpoints.sm})`,
  md: `@media (min-width: ${breakpoints.md})`,
  lg: `@media (min-width: ${breakpoints.lg})`,
  xl: `@media (min-width: ${breakpoints.xl})`,
  '2xl': `@media (min-width: ${breakpoints['2xl']})`,
  
  // Mobile-first approach
  above: (breakpoint: keyof typeof breakpoints) => 
    `@media (min-width: ${breakpoints[breakpoint]})`,
  
  // Desktop-first approach
  below: (breakpoint: keyof typeof breakpoints) => 
    `@media (max-width: ${breakpoints[breakpoint]})`,
};

/**
 * Creates responsive CSS custom properties
 */
export function createResponsiveProperty(
  property: string,
  values: Partial<Record<keyof typeof breakpoints | 'base', string>>
) {
  const baseValue = values.base || values.sm;
  let css = `${property}: ${baseValue};`;
  
  Object.entries(values).forEach(([breakpoint, value]) => {
    if (breakpoint !== 'base' && breakpoint in breakpoints) {
      css += `\n${mediaQuery[breakpoint as keyof typeof breakpoints]} { ${property}: ${value}; }`;
    }
  });
  
  return css;
}
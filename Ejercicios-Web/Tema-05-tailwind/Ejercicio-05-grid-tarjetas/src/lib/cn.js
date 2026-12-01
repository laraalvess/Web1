import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// clsx compone clases condicionales; twMerge deja la última en caso de conflicto
export function cn(...entradas) {
  return twMerge(clsx(entradas))
}

import {
  inject,
  type InjectionKey,
  type Ref,
} from 'vue'

export interface DropdownContext {
  open: Ref<boolean>
  triggerId: string
  contentId: string
  toggle: () => void
  close: (restoreFocus?: boolean) => void
}

export const dropdownKey: InjectionKey<DropdownContext> =
  Symbol('DropdownContext')

export function useDropdownContext(): DropdownContext {
  const context = inject(dropdownKey)

  if (!context) {
    throw new Error(
      'Dropdown components must be used inside Dropdown.Root.',
    )
  }

  return context
}

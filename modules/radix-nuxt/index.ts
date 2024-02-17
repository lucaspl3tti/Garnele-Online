import { defineNuxtModule, addComponent } from 'nuxt/kit'

const components = {
  accordion: [
    'AccordionContent',
    'AccordionHeader',
    'AccordionItem',
    'AccordionRoot',
    'AccordionTrigger'
  ],
  alertDialog: [
    'AlertDialogRoot',
    'AlertDialogTrigger',
    'AlertDialogPortal',
    'AlertDialogContent',
    'AlertDialogOverlay',
    'AlertDialogCancel',
    'AlertDialogTitle',
    'AlertDialogDescription',
    'AlertDialogAction'
  ],
  aspectRatio: [
    'AspectRatio'
  ],
  avatar: [
    'AvatarRoot',
    'AvatarImage',
    'AvatarFallback'
  ],
  checkbox: [
    'CheckboxRoot',
    'CheckboxIndicator'
  ],
  collapsible: [
    'CollapsibleRoot',
    'CollapsibleTrigger',
    'CollapsibleContent'
  ],
  combobox: [
    'ComboboxRoot',
    'ComboboxInput',
    'ComboboxAnchor',
    'ComboboxTrigger',
    'ComboboxCancel',
    'ComboboxGroup',
    'ComboboxLabel',
    'ComboboxContent',
    'ComboboxEmpty',
    'ComboboxViewport',
    'ComboboxItem',
    'ComboboxItemIndicator',
    'ComboboxSeparator',
    'ComboboxArrow',
    'ComboboxPortal'
  ],
  configProvider: [
    'ConfigProvider'
  ],
  contextMenu: [
    'ContextMenuRoot',
    'ContextMenuTrigger',
    'ContextMenuPortal',
    'ContextMenuContent',
    'ContextMenuArrow',
    'ContextMenuItem',
    'ContextMenuGroup',
    'ContextMenuSeparator',
    'ContextMenuCheckboxItem',
    'ContextMenuItemIndicator',
    'ContextMenuLabel',
    'ContextMenuRadioGroup',
    'ContextMenuRadioItem',
    'ContextMenuSub',
    'ContextMenuSubContent',
    'ContextMenuSubTrigger'
  ],
  dialog: [
    'DialogRoot',
    'DialogTrigger',
    'DialogPortal',
    'DialogContent',
    'DialogOverlay',
    'DialogClose',
    'DialogTitle',
    'DialogDescription'
  ],
  dropdownMenu: [
    'DropdownMenuRoot',
    'DropdownMenuTrigger',
    'DropdownMenuPortal',
    'DropdownMenuContent',
    'DropdownMenuArrow',
    'DropdownMenuItem',
    'DropdownMenuGroup',
    'DropdownMenuSeparator',
    'DropdownMenuCheckboxItem',
    'DropdownMenuItemIndicator',
    'DropdownMenuLabel',
    'DropdownMenuRadioGroup',
    'DropdownMenuRadioItem',
    'DropdownMenuSub',
    'DropdownMenuSubContent',
    'DropdownMenuSubTrigger'
  ],
  hoverCard: [
    'HoverCardRoot',
    'HoverCardTrigger',
    'HoverCardPortal',
    'HoverCardContent',
    'HoverCardArrow'
  ],
  label: [
    'Label'
  ],
  menubar: [
    'MenubarRoot',
    'MenubarTrigger',
    'MenubarPortal',
    'MenubarContent',
    'MenubarArrow',
    'MenubarItem',
    'MenubarGroup',
    'MenubarSeparator',
    'MenubarCheckboxItem',
    'MenubarItemIndicator',
    'MenubarLabel',
    'MenubarRadioGroup',
    'MenubarRadioItem',
    'MenubarSub',
    'MenubarSubContent',
    'MenubarSubTrigger',
    'MenubarMenu'
  ],
  navigationMenu: [
    'NavigationMenuContent',
    'NavigationMenuIndicator',
    'NavigationMenuItem',
    'NavigationMenuLink',
    'NavigationMenuList',
    'NavigationMenuRoot',
    'NavigationMenuSub',
    'NavigationMenuTrigger',
    'NavigationMenuViewport'
  ],
  pagination: [
    'PaginationRoot',
    'PaginationEllipsis',
    'PaginationFirst',
    'PaginationLast',
    'PaginationList',
    'PaginationListItem',
    'PaginationNext',
    'PaginationPrev'
  ],
  pinInput: [
    'PinInputRoot',
    'PinInputInput'
  ],
  popover: [
    'PopoverRoot',
    'PopoverTrigger',
    'PopoverPortal',
    'PopoverContent',
    'PopoverArrow',
    'PopoverClose',
    'PopoverAnchor'
  ],
  progress: [
    'ProgressRoot',
    'ProgressIndicator'
  ],
  radioGroup: [
    'RadioGroupRoot',
    'RadioGroupItem',
    'RadioGroupIndicator'
  ],
  scrollArea: [
    'ScrollAreaRoot',
    'ScrollAreaViewport',
    'ScrollAreaScrollbar',
    'ScrollAreaThumb',
    'ScrollAreaCorner'
  ],
  select: [
    'SelectRoot',
    'SelectTrigger',
    'SelectPortal',
    'SelectContent',
    'SelectArrow',
    'SelectSeparator',
    'SelectItemIndicator',
    'SelectLabel',
    'SelectGroup',
    'SelectItem',
    'SelectItemText',
    'SelectViewport',
    'SelectScrollUpButton',
    'SelectScrollDownButton',
    'SelectValue',
    'SelectIcon'
  ],
  separator: [
    'Separator'
  ],
  slider: [
    'SliderRoot',
    'SliderThumb',
    'SliderTrack',
    'SliderRange'
  ],
  switch: [
    'SwitchRoot',
    'SwitchThumb'
  ],
  tabs: [
    'TabsRoot',
    'TabsList',
    'TabsContent',
    'TabsTrigger',
    'TabsIndicator'
  ],
  tagsInput: [
    'TagsInputRoot',
    'TagsInputInput',
    'TagsInputItem',
    'TagsInputItemText',
    'TagsInputItemDelete',
    'TagsInputClear'
  ],
  toast: [
    'ToastProvider',
    'ToastRoot',
    'ToastAction',
    'ToastClose',
    'ToastViewport',
    'ToastTitle',
    'ToastDescription'
  ],
  toggle: [
    'Toggle'
  ],
  toggleGroup: [
    'ToggleGroupRoot',
    'ToggleGroupItem'
  ],
  toolbar: [
    'ToolbarRoot',
    'ToolbarButton',
    'ToolbarLink',
    'ToolbarToggleGroup',
    'ToolbarToggleItem',
    'ToolbarSeparator'
  ],
  tooltip: [
    'TooltipRoot',
    'TooltipTrigger',
    'TooltipContent',
    'TooltipArrow',
    'TooltipPortal',
    'TooltipProvider'
  ],
  primitive: [
    'Primitive',
    'Slot'
  ],
  visuallyHidden: [
    'VisuallyHidden'
  ]
}

export default defineNuxtModule({
  meta: {
    name: '@radix-nuxt',
    configKey: 'radixNuxt',
    compatibility: {
      nuxt: '^3.0.0',
    },
  },

  defaults: {
    prefix: 'Rx',
    components: true,
  },

  setup(options: { prefix: string, components: any }) {
    function getComponents(): string[] {
      if (typeof options.components === 'object') {
        return Object.entries(components)
          .filter(([name]: [string, string[]]): string => {
            return options.components[name]
          })
          .flatMap(([components]: [string, string[]]): string => components)
      }
      if (options.components)
        return Object.values(components).flat()

      return []
    }

    for (const component of getComponents()) {
      addComponent({
        name: `${options.prefix}${component}`,
        export: component,
        filePath: 'radix-vue'
      })
    }
  }
})

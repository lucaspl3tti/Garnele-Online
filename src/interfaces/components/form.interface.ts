import type { InputType } from 'bootstrap-vue-next';

export interface FormGroupProperties {
  id: string
  label?: string
  labelFor?: string
  description?: string
}

export interface FormInput {
  id: string
  type?: InputType
  placeholder?: string
  trim?: boolean
}

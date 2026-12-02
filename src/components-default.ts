import type {
  Props as UCheckboxProps,
  Emits as UCheckboxEmits,
  Slots as UCheckboxSlots,
} from './UCheckbox.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UCheckbox?: UiloComponentDefault<UCheckboxProps, UCheckboxEmits, UCheckboxSlots>;
  }
}

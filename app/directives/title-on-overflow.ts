import type { Directive } from "vue";

const states = new WeakMap<HTMLElement, {
  observer: ResizeObserver;
  update: (title: string) => void;
}>();

export const vTitleOnOverflow: Directive<HTMLElement, string> = {
  mounted(el, binding) {
    let title = binding.value;

    const update = (nextTitle: string = title) => {
      title = nextTitle;
      el.title = el.scrollWidth > el.clientWidth ? title : "";
    };

    const observer = new ResizeObserver(() => update());

    states.set(el, { observer, update });
    observer.observe(el);

    update();
  },

  updated(el, binding) {
    states.get(el)?.update(binding.value);
  },

  beforeUnmount(el) {
    states.get(el)?.observer.disconnect();
    states.delete(el);
  },
};

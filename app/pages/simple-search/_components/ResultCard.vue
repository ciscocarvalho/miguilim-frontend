<script setup lang="ts">
import { cn } from 'tailwind-variants';
import type { Directive } from 'vue';
import { getAppContext } from '~/services/app-context';

type Props = {
  title: string;
  institutionName?: string;
  collectionId: string;
  issn?: string;
  registeredAt?: string;
  updatedAt?: string;
  handle: string;
};

const props = defineProps<Props>();

const appContext = await getAppContext();
const { d, t, locale } = useI18n();
const localePath = useLocalePath();

const itemType = computed(() =>
  props.collectionId === appContext.notable.collections.journals.id
    ? 'journal'
    : 'portal',
);

const iconContainerClass = computed(() =>
  cn(
    'rounded-full p-2',
    itemType.value === 'journal' ? 'bg-[#0D7AD6]' : 'bg-[#FFD100]',
  ),
);

function updateTitle(element: HTMLElement, title: string) {
  if (element.scrollWidth > element.clientWidth) {
    element.setAttribute('title', title);
  } else {
    element.removeAttribute('title');
  }
}

const vTitleOnOverflow: Directive<HTMLElement, string> = {
  mounted(element, binding) {
    updateTitle(element, binding.value);
  },
  updated(element, binding) {
    updateTitle(element, binding.value);
  },
};
</script>

<template>
  <div class="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white px-10 py-6 text-[#333]">
    <h2>
      <a
        :href="localePath(`/handle/${props.handle}`)"
        class="block truncate text-[1.2rem] font-semibold text-nowrap text-[#071D41] transition-colors hover:text-[#0D7AD6] hover:underline"
        v-title-on-overflow="props.title"
      >
        {{ props.title }}
      </a>
    </h2>

    <div class="flex flex-col">
      <DropdownSeparator />

      <h3
        v-if="props.institutionName === undefined"
        class="truncate text-[0.9rem] text-nowrap text-gray-500"
      >
        {{ t('simple_search_result_no_institution') }}
      </h3>

      <h3
        v-else
        class="truncate text-[0.9rem] text-nowrap italic"
      >
        {{ props.institutionName }}
      </h3>

      <DropdownSeparator />
    </div>

    <div class="flex justify-between text-[0.9rem]">
      <div class="flex items-center gap-4">
        <div class="flex items-center gap-2">
          <div :class="iconContainerClass">
            <!-- Journal icon -->
            <svg
              v-if="itemType === 'journal'"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.5 18C6.10218 18 5.72064 18.158 5.43934 18.4393C5.15804 18.7206 5 19.1022 5 19.5C5 20.0523 4.55228 20.5 4 20.5C3.44772 20.5 3 20.0523 3 19.5C3 18.5717 3.36875 17.6815 4.02513 17.0251C4.6815 16.3687 5.57174 16 6.5 16H20C20.5523 16 21 16.4477 21 17C21 17.5523 20.5523 18 20 18H6.5Z"
                fill="#FFFFFF"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.5 3C6.10218 3 5.72064 3.15804 5.43934 3.43934C5.15804 3.72064 5 4.10218 5 4.5V19.5C5 19.8978 5.15804 20.2794 5.43934 20.5607C5.72064 20.842 6.10218 21 6.5 21H19V3H6.5ZM6.5 1H20C20.5523 1 21 1.44772 21 2V22C21 22.5523 20.5523 23 20 23H6.5C5.57174 23 4.6815 22.6313 4.02513 21.9749C3.36875 21.3185 3 20.4283 3 19.5V4.5C3 3.57174 3.36875 2.6815 4.02513 2.02513C4.6815 1.36875 5.57174 1 6.5 1Z"
                fill="#FFFFFF"
              />
            </svg>

            <!-- Portal icon -->
            <svg
              v-else
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3.614 21C3.284 21 2.944 20.91 2.654 20.75C2.354 20.59 2.104 20.35 1.924 20.06C1.744 19.77 1.644 19.43 1.624 19.09C1.604 18.75 1.684 18.41 1.834 18.1L3.004 15.76V7C3.004 6.2 3.314 5.45 3.884 4.88C4.454 4.31 5.204 4 6.004 4H18.004C18.804 4 19.564 4.31 20.124 4.88C20.694 5.44 21.004 6.2 21.004 7V15.76L22.174 18.1C22.324 18.4 22.404 18.74 22.384 19.08C22.364 19.43 22.264 19.76 22.084 20.05C21.904 20.34 21.644 20.59 21.344 20.75C21.054 20.92 20.714 21 20.374 21H3.624C3.614 21 3.614 21 3.614 21ZM4.614 17L3.614 19H20.384L19.384 17H4.614ZM5.004 15H19.004V7C19.004 6.73 18.904 6.48 18.714 6.29C18.524 6.1 18.264 6 18.004 6H6.004C5.734 6 5.484 6.11 5.294 6.29C5.104 6.48 5.004 6.74 5.004 7V15Z"
                fill="#071D41"
              />
            </svg>
          </div>

          <span class="font-semibold">
            {{
              itemType === 'journal'
                ? t('simple_search_result_type_journal')
                : t('simple_search_result_type_portal')
            }}
          </span>
        </div>

        <template v-if="itemType === 'journal' && props.issn !== undefined">
          <div class="h-2 w-px bg-[#04132A]"></div>
          <span>
            <b>{{ t('simple_search_result_issn') }}</b>
            {{ props.issn }}
          </span>
        </template>
      </div>

      <div>
        <span v-if="props.registeredAt !== undefined">
          <b>{{ t('simple_search_result_registered_at') }}</b>
          {{ d(props.registeredAt, 'date', locale) }}
          <br />
        </span>

        <span>
          <b>{{ t('simple_search_result_updated_at') }}</b>
          {{ props.updatedAt }}
        </span>
      </div>
    </div>
  </div>
</template>

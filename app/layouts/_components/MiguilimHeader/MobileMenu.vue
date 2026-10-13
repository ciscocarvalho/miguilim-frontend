<script setup lang="ts">
import { navItems } from '~/layouts/_components/MiguilimHeader/nav-items';
import type { MockAppState } from '~/layouts/_components/MiguilimHeader/types';
import type { Locale } from '#i18n';
import { resolveComponent } from 'vue';

defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  close: [],
}>();

const NuxtLink = resolveComponent('NuxtLink');
const { t, locale, locales, setLocale } = useI18n();
const localePath = useLocalePath();
const localeOptions = computed(() =>
  locales.value.map(({ code, name }) => ({ code, name }))
)
const appState = reactive<MockAppState>({
  authStatus: {
    authenticated: false,
  },
  user: undefined,
});
function getLocaleName(code: string): string {
  return locales.value.find(item => item.code === code)?.name ?? code
}
async function changeLocale(code: Locale) {
  emit('close');
  await setLocale(code);
}
</script>

<template>
  <ul
    v-if="open"
    class="absolute bottom-0 left-0 z-10 w-full translate-y-full justify-center bg-white/90 px-8 py-4 shadow-md backdrop-blur-sm lg:hidden"
  >
    <Accordion v-slot="{ group }" type="single">
      <template
        v-for="(navItem, index) in navItems"
        :key="navItem.key"
      >
        <li role="none" class="flex">
          <CollapsibleRoot
            v-if="navItem.type === 'menu'"
            :group="group"
            :value="`nav-${index}`"
          >
            <template #trigger>
              {{ t(navItem.key) }}
            </template>

            <ul class="w-full">
              <template
                v-for="(item, itemIndex) in navItem.items"
                :key="`${navItem.key}-${itemIndex}`"
              >
                <li v-if="item.type === 'link'">
                  <DropdownItem v-slot="{ itemClass }">
                    <Button
                      :as="NuxtLink"
                      :to="localePath(item.to)"
                      :class="[
                        itemClass,
                        'w-full truncate px-5 py-2.5 text-nowrap',
                      ]"
                    >
                      {{ t(item.key) }}
                    </Button>
                  </DropdownItem>
                </li>

                <li
                  v-else-if="item.type === 'separator'"
                  role="separator"
                >
                  <DropdownSeparator v-slot="{ separatorClass }">
                    <div :class="separatorClass" />
                  </DropdownSeparator>
                </li>

                <li v-else-if="item.type === 'header'">
                  <DropdownHeader v-slot="{ headerClass }">
                    <h3 :class="headerClass">
                      {{ t(item.key) }}
                    </h3>
                  </DropdownHeader>
                </li>
              </template>
            </ul>
          </CollapsibleRoot>

          <Button
            v-else
            :as="NuxtLink"
            :to="localePath(navItem.to)"
            class="w-full"
          >
            {{ t(navItem.key) }}
          </Button>
        </li>
      </template>
    </Accordion>

    <template
      v-if="
        localeOptions.length > 1 ||
        appState.user !== undefined ||
        !appState.authStatus.authenticated
      "
    >
      <li class="my-2 border-t border-[#F2F2F2]" />

      <Accordion v-slot="{ group }" type="single">
        <li
          v-if="localeOptions.length > 1"
          role="none"
          class="flex"
        >
          <CollapsibleRoot :group="group" value="locale">
            <template #icon>
              <Icon
                name="heroicons:globe-alt-solid"
                size="24px"
                class="size-6 shrink-0 pointer-events-none"
              />
            </template>

            <template #trigger>
              {{ getLocaleName(locale) }}
            </template>

            <ul class="w-full">
              <li
                v-for="option in localeOptions"
                :key="option.code"
              >
                <DropdownItem v-slot="{ itemClass }">
                  <Button
                    :class="[
                      itemClass,
                      'w-full px-5 py-2.5 text-start text-nowrap',
                      option.code === locale
                        ? 'bg-[#04132A] text-white hover:bg-[#04132A]'
                        : '',
                    ]"
                    @click="changeLocale(option.code)"
                  >
                    {{ option.name }}
                  </Button>
                </DropdownItem>
              </li>
            </ul>
          </CollapsibleRoot>
        </li>

        <li role="none" class="flex">
          <CollapsibleRoot :group="group" value="user">
            <template #icon>
              <Icon
                name="heroicons:user-solid"
                size="24px"
                class="size-6 shrink-0 pointer-events-none"
              />
            </template>

            <template #trigger>
              <span class="max-w-full truncate">
                {{
                  appState.authStatus.authenticated
                    ? appState.user?.email
                    : t('login')
                }}
              </span>
            </template>

            <ul class="w-full">
              <li>
                <DropdownItem v-slot="{ itemClass }">
                  <Button
                    :as="NuxtLink"
                    :to="localePath('/mydspace')"
                    :class="[
                      itemClass,
                      'w-full truncate px-5 py-2.5 text-nowrap',
                    ]"
                  >
                    {{ t('my_dspace') }}
                  </Button>
                </DropdownItem>
              </li>

              <li>
                <DropdownItem v-slot="{ itemClass }">
                  <Button
                    :as="NuxtLink"
                    :to="localePath('/subscribe')"
                    :class="[
                      itemClass,
                      'w-full truncate px-5 py-2.5 text-nowrap',
                    ]"
                  >
                    {{ t('subscribe') }}
                  </Button>
                </DropdownItem>
              </li>

              <li>
                <DropdownItem v-slot="{ itemClass }">
                  <Button
                    :as="NuxtLink"
                    :to="localePath('/profile')"
                    :class="[
                      itemClass,
                      'w-full truncate px-5 py-2.5 text-nowrap',
                    ]"
                  >
                    {{ t('edit_profile') }}
                  </Button>
                </DropdownItem>
              </li>

              <li
                v-if="appState.user !== undefined"
                role="separator"
              >
                <DropdownSeparator v-slot="{ separatorClass }">
                  <div :class="separatorClass" />
                </DropdownSeparator>
              </li>

              <li
                v-if="
                  appState.user !== undefined &&
                  appState.user.isAdministrator
                "
              >
                <DropdownItem v-slot="{ itemClass }">
                  <Button
                    :as="NuxtLink"
                    :to="localePath('/admin')"
                    :class="[
                      itemClass,
                      'w-full truncate px-5 py-2.5 text-nowrap',
                    ]"
                  >
                    {{ t('administrator') }}
                  </Button>
                </DropdownItem>
              </li>

              <li v-if="appState.user !== undefined">
                <DropdownItem v-slot="{ itemClass }">
                  <Button
                    :as="NuxtLink"
                    :to="localePath('/logout')"
                    :class="[
                      itemClass,
                      'w-full px-5 py-2.5 text-nowrap',
                    ]"
                  >
                    <div class="flex items-center gap-1">
                      <Icon
                        name="heroicons:arrow-left-start-on-rectangle-solid"
                        size="24px"
                        class="size-6 shrink-0 pointer-events-none"
                      />
                      {{ t('logout') }}
                    </div>
                  </Button>
                </DropdownItem>
              </li>
            </ul>
          </CollapsibleRoot>
        </li>
      </Accordion>
    </template>
  </ul>
</template>

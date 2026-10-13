<script setup lang="ts">
import { resolveComponent } from 'vue';
const NuxtLink = resolveComponent('NuxtLink');
import { navItems } from '~/layouts/_components/MiguilimHeader/nav-items';
const localePath = useLocalePath();
const { t } = useI18n();
</script>

<template>
  <ul class="flex items-center justify-between">
    <li>
      <Button
        :as="NuxtLink"
        :to="localePath('/')"
        class="flex"
      >
        <span>
          <Icon
            name="heroicons:home-solid"
            size="24px"
            class="size-6 pointer-events-none"
          />
          <span class="hidden">{{ t('home_page') }}</span>
        </span>
      </Button>
    </li>

    <li
      v-for="navItem in navItems"
      :key="navItem.key"
    >
      <template v-if="navItem.type === 'menu'">
        <DropdownRoot>
          <DropdownTrigger v-slot="{ triggerProps, open }">
            <Button
              v-bind="triggerProps"
              class="flex items-center justify-center gap-1"
              :class="
                open
                  ? 'bg-[#04132A] text-white hover:bg-[#04132A]'
                  : ''
              "
            >
              {{ t(navItem.key) }}
              <Icon
                :name="
                  open
                    ? 'heroicons:chevron-up-solid'
                    : 'heroicons:chevron-down-solid'
                "
                size="16px"
                class="size-4 shrink-0 pointer-events-none"
              />
            </Button>
          </DropdownTrigger>

          <DropdownContent
            v-slot="{ contentProps, contentClass, close: closeMenu }"
            placement="bottom-start"
          >
            <ul
              v-bind="contentProps"
              :class="[
                contentClass,
                'min-w-64 rounded bg-white py-2 shadow-md ring-1 ring-black/10',
              ]"
            >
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
                      @click="closeMenu()"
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
          </DropdownContent>
        </DropdownRoot>
      </template>

      <Button
        v-else
        :as="NuxtLink"
        :to="localePath(navItem.to)"
      >
        {{ t(navItem.key) }}
      </Button>
    </li>
  </ul>
</template>

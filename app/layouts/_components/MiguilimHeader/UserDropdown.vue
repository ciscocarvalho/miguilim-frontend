<script setup lang="ts">
import { resolveComponent } from 'vue';
import type { MockAppState } from '~/layouts/_components/MiguilimHeader/types';

const NuxtLink = resolveComponent('NuxtLink');
const appState = reactive<MockAppState>({
  authStatus: {
    authenticated: false,
  },
  user: undefined,
});
const { t } = useI18n();
const localePath = useLocalePath();
</script>

<template>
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
        <Icon
          name="heroicons:user-solid"
          size="16px"
          class="size-4 shrink-0 pointer-events-none"
        />

        <span class="max-w-32 truncate">
          {{
            appState.authStatus.authenticated
              ? appState.user?.email
              : t('login')
          }}
        </span>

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
      v-slot="{ contentProps, contentClass, close }"
      placement="bottom-end"
    >
      <ul
        v-bind="contentProps"
        :class="[
          contentClass,
          'w-45 rounded bg-white py-2 shadow-md ring-1 ring-black/10',
        ]"
      >
        <li>
          <DropdownItem v-slot="{ itemClass }">
            <Button
              :as="NuxtLink"
              :to="localePath('/mydspace')"
              :class="[
                itemClass,
                'w-full truncate px-5 py-2.5 text-nowrap',
              ]"
              @click="close()"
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
              :class="[itemClass, 'w-full px-5 py-2.5 whitespace-normal']"
              @click="close()"
            >
              <span class="block min-w-0 flex-1 line-clamp-2 whitespace-normal text-left">
                {{ t('email_updates') }}
              </span>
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
              @click="close()"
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
              @click="close()"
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
              @click="close()"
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
    </DropdownContent>
  </DropdownRoot>
</template>

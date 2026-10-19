<script setup lang="ts">
import Logos from '~/layouts/_components/MiguilimHeader/Logos.vue';
import MobileMenuButton from '~/layouts/_components/MiguilimHeader/MobileMenuButton.vue';
import MobileMenu from '~/layouts/_components/MiguilimHeader/MobileMenu.vue';
import DesktopNav from '~/layouts/_components/MiguilimHeader/DesktopNav.vue';
import UserDropdown from '~/layouts/_components/MiguilimHeader/UserDropdown.vue';
import LocaleDropdown from '~/layouts/_components/MiguilimHeader/LocaleDropdown.vue';

const { setLocale } = useI18n();
const mobileNavMenuOpen = ref(false);
</script>

<template>
  <header>
    <nav
      class="relative w-full border-b border-b-[#F2F2F2] text-nowrap text-[#04132A]"
    >
      <div
        class="mx-auto flex max-w-(--breakpoint-xl) flex-wrap items-center justify-between"
      >
        <Logos />
        <MobileMenuButton :open="mobileNavMenuOpen" @toggle="mobileNavMenuOpen = !mobileNavMenuOpen" />
        <MobileMenu :open="mobileNavMenuOpen" />

        <div
          class="hidden flex-1 items-center justify-between text-[14px] max-lg:hidden lg:flex"
        >
          <DesktopNav />

          <div class="flex items-center justify-center">
            <div class="self-stretch flex">
              <LocaleDropdown
                @set-locale="
                  async (code: any) => {
                    mobileNavMenuOpen = false;
                    await setLocale(code);
                  }
                "
              />
            </div>

            <UserDropdown />
          </div>
        </div>
      </div>
    </nav>
  </header>
</template>

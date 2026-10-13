<script setup lang="ts">
import Logos from '~/layouts/_components/MiguilimHeader/Logos.vue';
import MobileMenuButton from '~/layouts/_components/MiguilimHeader/MobileMenuButton.vue';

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
        <MobileMenu />

        <div
          class="hidden flex-1 items-center justify-between text-[14px] max-lg:hidden lg:flex"
        >
          <DesktopNav />

          <div class="flex items-center justify-center">
            <LocaleDropdown
              @set-locale="
                async (code: any) => {
                  mobileNavMenuOpen = false;
                  await setLocale(code);
                }
              "
            />
            <UserDropdown />
          </div>
        </div>
      </div>
    </nav>
  </header>
</template>

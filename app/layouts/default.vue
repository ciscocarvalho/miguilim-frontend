<script setup lang="ts">
import GoogleTranslateWidget from '~/layouts/_components/GoogleTranslateWidget.vue'
import GovNav from '~/layouts/_components/GovNav.vue'
import MiguilimFooter from '~/layouts/_components/MiguilimFooter.vue'
import MiguilimHeader from '~/layouts/_components/MiguilimHeader.vue'

interface AppState {
  authStatus: {
    authenticated: boolean
  }
  user?: {
    email?: string
    isAdministrator?: boolean
  }
}

// Temporary unauthenticated state until connected to your auth implementation.
const appState = useState<AppState>('app-state', () => ({
  authStatus: {
    authenticated: false,
  },
}))
</script>

<template>
  <div class="flex min-h-screen flex-col bg-[#FAFAFA]">
    <GovNav />
    <MiguilimHeader :app-state='appState' />
    <GoogleTranslateWidget />
    <div class="mx-auto flex w-full max-w-(--breakpoint-xl) flex-1 flex-col p-4 xl:px-5 xl:py-10">
      <slot />
    </div>
    <MiguilimFooter />
  </div>

  <div class="hidden">
    <!-- <a href={resolve(localizeHref(page.url.pathname, { locale }) as Pathname)}>{locale}</a> -->
  </div>
</template>

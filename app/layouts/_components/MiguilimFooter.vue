<script setup lang="ts">
import govLogo from '~/assets/images/gov-logo.svg'

const { t } = useI18n()
</script>

<template>
  <footer class="w-full">
    <div class="bg-[#FFD100]">
      <div class="mx-auto flex h-12 max-w-(--breakpoint-xl) items-center justify-center gap-12">
        <a
          href="https://www.youtube.com/user/IBICTbr/"
          :title="t('ibict_youtube_profile')"
          target="_blank"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M21.5821 7.16905C21.3521 6.30296 20.6744 5.62086 19.8139 5.38938C18.2542 4.96875 12 4.96875 12 4.96875C12 4.96875 5.74586 4.96875 4.18613 5.38938C3.32565 5.6209 2.64794 6.30296 2.41792 7.16905C2 8.73889 2 12.0142 2 12.0142C2 12.0142 2 15.2895 2.41792 16.8593C2.64794 17.7254 3.32565 18.3791 4.18613 18.6106C5.74586 19.0312 12 19.0312 12 19.0312C12 19.0312 18.2541 19.0312 19.8139 18.6106C20.6744 18.3791 21.3521 17.7254 21.5821 16.8593C22 15.2895 22 12.0142 22 12.0142C22 12.0142 22 8.73889 21.5821 7.16905V7.16905ZM9.95453 14.9879V9.04046L15.1818 12.0143L9.95453 14.9879V14.9879Z"
              fill="black"
            ></path>
          </svg>
        </a>
        <a
          href="https://www.facebook.com/IBICTbr/"
          :title="t('ibict_facebook_profile')"
          target="_blank"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16.6539 13.25L17.2094 9.63047H13.7364V7.28164C13.7364 6.29141 14.2215 5.32617 15.777 5.32617H17.3559V2.24453C17.3559 2.24453 15.9231 2 14.5531 2C11.693 2 9.82346 3.73359 9.82346 6.87188V9.63047H6.64417V13.25H9.82346V22H13.7364V13.25H16.6539Z"
              fill="black"
            ></path>
          </svg>
        </a>
        <a href="https://x.com/ibictbr" :title="t('ibict_x_profile')" target="_blank">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
              fill="#000000"
            />
          </svg>
        </a>
      </div>
    </div>

    <div
      class="border-top border-top-solid border-top-[#EBEBEB] mx-auto flex max-w-(--breakpoint-xl) flex-col items-center justify-center gap-4 pt-6 pb-4"
    >
      <div class="flex gap-2.5">
        <span>
          <img class="h-25 p-4" height="100" :src="govLogo" :alt="t('ibict_mcti_logo')" />
        </span>
      </div>
      <span>
        <p class="text-center text-[#9A9A9A]">
          {{t('ibict_name')}} <br />
          {{t('ibict_address')}}
        </p>
      </span>
    </div>
  </footer>
</template>

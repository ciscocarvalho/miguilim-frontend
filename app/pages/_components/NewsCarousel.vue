<script setup lang="ts">
import { getObjects } from "~~/shared/services/dspace-api/discover/search/objects";
import AbecSeal from "~/assets/images/abec-seal.svg";
import DiamondSeal from "~/assets/images/diamond-seal.svg";
import OpenScienceSeal from "~/assets/images/open-science-seal.svg";
import { cn } from "tailwind-variants";
import Autoplay from "embla-carousel-autoplay";
import { getAppContext } from "~/services/app-context";
import useEmblaCarousel from "embla-carousel-vue";
import { vTitleOnOverflow } from "~/directives/title-on-overflow";

const appContext = await getAppContext();
const localePath = useLocalePath();
const { t, d } = useI18n();
const [DefineSealWithTooltip, ReuseSealWithTooltip] = createReusableTemplate({
  inheritAttrs: false,
});
const journalsId = appContext.notable.collections.journals.uuid;
const { data } = await useAsyncData(() => getObjects(useRequestEvent() ?? null, {
  dsoType: "item",
  scope: journalsId,
  sort: "lastModified,DESC",
}));
const objects = data.value?._embedded.searchResult._embedded.objects;
const indexableObjects = objects?.map(({ _embedded }) => _embedded.indexableObject);

const items = reactive<{
  title: string;
  institution: string;
  updatedAt: string;
  handle: string;
  seals: { src: string; alt: string; tooltipText: string }[];
}[]>(
  indexableObjects === undefined
    ? []
    : indexableObjects.map(({ name, metadata, lastModified, handle }) => {
        return {
          title: name,
          institution: metadata["dc.publisher.name"]?.[0]?.value ?? '',
          updatedAt: t('updated_at', { date: d(lastModified, 'date'), time: d(lastModified, 'time') }),
          handle,
          seals: [
            "dc.identifier.abecbrasil" in metadata
              ? { src: AbecSeal, alt: t('abec_seal_alt'), tooltipText: t("abec_seal") }
              : undefined,
            "dc.identifier.openscienceseal" in metadata
              ? { src: OpenScienceSeal, alt: t('open_science_seal_alt'), tooltipText: t("open_science_seal") }
              : undefined,
            "dc.identifier.diamondjournalseal" in metadata
              ? { src: DiamondSeal, alt: t('diamond_seal_alt'), tooltipText: t("diamond_seal") }
              : undefined,
          ].filter((v) => v !== undefined),
        }
      })
);

const autoplay = Autoplay({ delay: 10000 });

const [emblaRef, emblaApi] = useEmblaCarousel({
  loop: true,
  duration: 0,
  watchDrag: (_, event) => {
    if (event.type === 'mousedown') {
      return !(
        event.target instanceof Element &&
        event.target.closest('a')
      );
    }

    return true;
  },
}, [autoplay]);
// Ignore the "<ref> is declared but its value is never read." typescript hint.
// The proper fix would be for embla to use `useTemplateRef()`, but we don't
// control embla's code. So this is a necessary workaround.
// https://github.com/vuejs/language-tools/issues/5815
void emblaRef;

const scrollSnaps = ref<number[]>([]);
const selectedSnap = ref(0);

watch(emblaApi, (api) => {
  if (api === undefined) {
    return;
  }

  const updateSelectedSnap = () => {
    scrollSnaps.value = api.scrollSnapList();
    selectedSnap.value = api.selectedScrollSnap();
  };

  updateSelectedSnap();
  api.on("select", updateSelectedSnap);
  api.on("reInit", updateSelectedSnap);
});

function scrollPrev() {
  emblaApi.value?.scrollPrev();
  autoplay.reset();
}

function scrollNext() {
  emblaApi.value?.scrollNext();
  autoplay.reset();
}

function scrollTo(index: number) {
  emblaApi.value?.scrollTo(index);
  autoplay.reset();
}
</script>

<template>
  <DefineSealWithTooltip v-slot="{ src, alt, tooltipText }">
    <Tooltip>
      <template #trigger="{ id }">
        <img
          class="min-w-0"
          :src="src"
          :alt="alt"
          :aria-describedby="id"
        />
      </template>

      <template #content>
        <span>
          {{tooltipText}}
        </span>
      </template>
    </Tooltip>
  </DefineSealWithTooltip>

  <div class="relative my-8 w-full">
    <div class="relative border border-[#E8E8E8] rounded-lg bg-white">
      <div class="mx-8 w-auto overflow-hidden lg:mx-0" ref="emblaRef">
        <ul class="flex [touch-action:pan-y_pinch-zoom]">
          <li
            v-for="{ handle, updatedAt, title, institution, seals } in items"
            :key="handle"
            class="min-w-0 shrink-0 basis-full"
          >
            <NuxtLink
              :to="localePath(`/handle/${handle}`)"
              class="flex items-center gap-2 px-10 py-8"
              @dragstart.stop
            >
              <div class="hidden md:block">
                <div
                  class="flex flex-wrap justify-center items-center min-w-32 overflow-hidden"
                >
                  <ReuseSealWithTooltip
                    v-for="seal in seals"
                    :key="seal.src"
                    v-bind="seal"
                  />
                </div>
              </div>

              <div class="flex min-w-0 flex-col *:truncate">
                <div class="flex max-sm:flex-col gap-2 justify-start items-center">
                  <div class="md:hidden">
                    <div class="flex justify-center items-center">
                      <ReuseSealWithTooltip
                        v-for="seal in seals"
                        v-bind="seal"
                        :key="seal.src"
                      />
                    </div>
                  </div>

                  <p class="text-[14px] leading-[1.428571429] text-[#333]">
                    {{updatedAt}}
                  </p>
                </div>

                <h3 class="mt-3 mb-1 text-[1.8rem] text-[#071D41]" v-title-on-overflow="title">
                  {{title}}
                </h3>

                <p
                  class="text-[1.5rem] font-light text-[#04132A]"
                  v-title-on-overflow="institution"
                >
                  {{institution}}
                </p>
              </div>
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div
        class="absolute top-1/2 right-8 left-8 flex h-0 w-auto items-center justify-between px-4 2xl:right-0 2xl:left-0"
      >
        <button
          class="inline-flex h-12 w-12 -translate-x-full cursor-pointer items-center justify-center rounded-full border border-solid border-[#E8E8E8] bg-white hover:shadow-[0px_0px_74px_0px_rgba(0,0,0,0.16)]"
          @click="scrollPrev"
          :aria-label="t('previous_slide')"
          tabindex="-1"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="h-5 w-5"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M6.75 15.75L3 12m0 0l3.75-3.75M3 12h18"
            />
          </svg>
        </button>

        <button
          class="inline-flex h-12 w-12 translate-x-full cursor-pointer items-center justify-center rounded-full border border-solid border-[#E8E8E8] bg-white hover:shadow-[0px_0px_74px_0px_rgba(0,0,0,0.16)]"
          @click="scrollNext"
          :aria-label="t('next_slide')"
          tabindex="-1"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="h-5 w-5"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
            />
          </svg>
        </button>
      </div>
    </div>

    <div class="mt-4 flex flex-wrap justify-center items-center gap-2">
      <button
        type="button"
        v-for="(_, i) in scrollSnaps"
        :class="cn([
          selectedSnap === i ? 'bg-[#071D41]' : 'bg-[#E8E8E8]',
          'size-4 cursor-pointer rounded-full hover:shadow-[0_0_0_4px_rgba(7,29,65,0.25)]',
        ])"
        :aria-label="t('go_to_slide', { index: i + 1 })"
        :aria-current="selectedSnap === i ? 'true' : undefined"
        @click="() => scrollTo(i)"
      ></button>
    </div>
  </div>
</template>

<template>
  <div
    v-if="text.length !== 0"
    class="go-speech-synthehis"
  >
    <transition>
      <div
        v-show="speech.isPlaying.value || isInitiallyStarted"
        class="go-speech-synthehis__cancel-wrapper"
      >
        <div
          v-b-tooltip.hover.bottom="'Stoppen'"
          class="go-speech-synthehis__btn go-speech-synthehis__cancel"
          @click="onClickSpeechCancel"
        >
          <go-icon name="stop-circle" pack="bi" size="32" />
        </div>
      </div>
    </transition>

    <div class="go-speech-synthehis__toggle-wrapper">
      <div
        v-b-tooltip.hover.bottom="toggleTooltipText"
        :class="[
          'go-speech-synthehis__btn',
          'go-speech-synthehis__toggle',
          { 'go-speech-synthehis__btn--load': isLoading },
        ]"
        @click="onClickSpeechToggle"
      >
        <go-icon v-if="!isLoading" :name="icon" pack="bi" size="32" />

        <b-spinner v-else label="Spinning" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SpeechSynthehisProperties } from '@/interfaces/components/misc.interface'; // eslint-disable-line max-len

const properties = withDefaults(defineProps<SpeechSynthehisProperties>(), {
  text: undefined,
});

const synth: Ref<SpeechSynthesis|null> = ref(null);
const voices: Ref<SpeechSynthesisVoice[]> = ref([]);
const voice: Ref<SpeechSynthesisVoice|undefined> = ref();
const textToRead = computed(() => properties.text);
const isInitiallyStarted = ref(false);
const isReading = ref(false);
const isLoading = ref(false);
const iconSymbol = ref('play');
const icon = computed(() => `${iconSymbol.value}-circle`);
const toggleTooltipText = computed(() => {
  return speech.status.value === 'play' ? 'Pausieren' : 'Anhören';
});

const speech = useSpeechSynthesis(
  textToRead,
  { voice: voice.value, pitch: 1, rate: 1, lang: 'de-DE' },
);

onMounted(() => {
  if (speech.isSupported.value) {
    setTimeout(() => {
      synth.value = window.speechSynthesis;

      if (!synth.value) {
        return console.error('SpeechSynthesis is not supported');
      }

      getVoice();
    });
  }
});

watch(speech.isPlaying, async () => {
  isLoading.value = false;

  if (!isInitiallyStarted.value) {
    isInitiallyStarted.value = true;
  }
});

async function onClickSpeechToggle() {
  if (!speech.isSupported) {
    console.error('SpeechSynthesis is not supported on your device!');
  }

  isReading.value = !isReading.value;
  if (!voice.value) {await getVoice();}

  if (isReading.value) {
    isLoading.value = true;
    await play();
  } else {
    await pause();
  }
}

async function onClickSpeechCancel() {
  isReading.value = false;
  await stop();
}

function getVoice() {
  voices.value = [...synth.value!.getVoices()].filter((voice) => {
    return voice.lang === 'de-DE';
  });

  voice.value = voices.value.find((voice) => voice.name === 'Martin');

  if (!voice.value) {
    voice.value = voices.value.find((voice) => voice.name === 'Anna');
  }

  if (!voice.value) {
    voice.value = voices.value[0];
  }
}

async function play() {
  iconSymbol.value = 'pause';

  if (speech.status.value === 'pause') {
    await synth.value!.resume();
  }
  else {
    await speech.speak();
  }
}

async function pause() {
  iconSymbol.value = 'play';
  await synth.value!.pause();
}

async function stop() {
  iconSymbol.value = 'play';

  await speech.stop();
  speech.status.value = 'end';

  isReading.value = false;
  isInitiallyStarted.value = false;
}
</script>

<style lang="scss">
.go-speech-synthehis {
  position: relative;
  @include flex($gap: spacing(2)); // stylelint-disable-line at-rule-empty-line-before

  &__btn {
    @include flex;
    @include border(2px, $color: transparent, $radius: 50%);
    color: $color-black;
    transition: color $animation-speed, border-color $animation-speed;

    &--load {
      @include flex($justify: center, $align: center);
      @include size(36px);
      border-color: $color-black;

      &:hover {
        border-color: $color-secondary;
      }
    }

    &:hover {
      color: $color-secondary;
      cursor: pointer;
    }

    .nuxt-icon svg {
      margin-bottom: 0;
      margin-left: 0;
    }
  }

  .spinner-border {
    @include size(20px);
    vertical-align: sub;
  }
}

@include desktop-up {
  .go-speech-synthehis {
    &__cancel {
      @include absolute-position(
        $top: auto,
        $left: auto,
        $right: calc(100% + spacing(2)),
        $bottom: auto,
      );
    }
  }
}
</style>

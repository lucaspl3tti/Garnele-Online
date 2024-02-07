<template>
  <client-only>
    <div v-if="speech.isSupported && text.length !== 0" class="go-speech-synthehis">
      <transition>
        <b-button
          v-show="speech.isPlaying.value || isInitiallyStarted"
          v-b-tooltip.hover.bottom="'Stoppen'"
          variant="secondary"
          class="go-speech-synthehis__cancel btn-icon"
          @click="onClickSpeechCancel"
        >
          <go-icon name="stop-fill" pack="bi" size="24" />
        </b-button>
      </transition>

      <b-button
        v-b-tooltip.hover.bottom="speech.status.value === 'play' ? 'Pausieren' : 'Anhören'"
        variant="primary"
        class="go-speech-synthehis__toggle btn-icon"
        @click="onClickSpeechToggle"
      >
        <go-icon v-if="!isLoading" :name="icon" pack="bi" size="24" />

        <b-spinner v-else label="Spinning" />
      </b-button>
    </div>
  </client-only>
</template>

<script setup>
const properties = defineProps({
  text: {
    type: String,
    default: '',
    required: true,
  }
})

const synth = ref(null)
const voices = ref([])
const voice = ref(null)
const textToRead = computed(() => properties.text)
const isInitiallyStarted = ref(false)
const isReading = ref(false)
const isLoading = ref(false)
const iconSymbol = ref('play')
const icon = computed(() => `${iconSymbol.value}-fill`)

const speech = useSpeechSynthesis(
  textToRead,
  { voice, pitch: 1.25, rate: 1.1, lang: 'de-DE' },
)

onMounted(() => {
  if (speech.isSupported.value) {
    setTimeout(() => {
      synth.value = window.speechSynthesis
      getVoice()
    })
  }
})

watch(speech.isPlaying, async () => {
  isLoading.value = false

  if (!isInitiallyStarted.value) isInitiallyStarted.value = true
})

watch(speech.status, async (newValue) => {
  console.log('status', newValue)
})

async function onClickSpeechToggle() {
  isReading.value = !isReading.value
  if (!voice.value) await getVoice()

  if (isReading.value) {
    isLoading.value = true
    await play()
  } else {
    await pause()
  }
}

async function onClickSpeechCancel() {
  isReading.value = false
  await stop()
}

function getVoice() {
  voices.value = [...synth.value.getVoices()].filter((voice) => {
    return voice.lang === 'de-DE'
  })

  voice.value = voices.value[6]
}

async function play() {
  iconSymbol.value = 'pause'

  if (speech.status.value === 'pause') {
    await synth.value.resume()
  }
  else {
    await speech.speak()
  }
}

async function pause() {
  iconSymbol.value = 'play'
  await synth.value.pause()
}

async function stop() {
  iconSymbol.value = 'play'

  await speech.stop()
  speech.status.value = 'stop'

  isReading.value = false
  isInitiallyStarted.value = false
}
</script>

<style lang="scss">
.go-speech-synthehis {
  position: relative;
  display: flex;
  gap: spacing(2);

  .bi-icon-pause-fill,
  .bi-icon-stop-fill {
    svg {
      margin-left: 1px;
    }
  }

  .spinner-border {
    width: 20px;
    height: 20px;
    vertical-align: sub;
  }
}

@include desktop-up {
  .go-speech-synthehis {
    &__cancel {
      position: absolute;
      right: calc(100% + spacing(2));
    }
  }
}
</style>

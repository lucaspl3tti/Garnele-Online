<template>
  <div
    class="nuxt-loading-indicator app-loading-indicator"
    :style="{
      position: 'fixed',
      top: 0,
      right: 0,
      left: 0,
      pointerEvents: 'none',
      width: 'auto',
      height: `${height}px`,
      opacity: isLoading ? 1 : 0,
      background: color || undefined,
      backgroundSize: `${(100 / progress) * 100}% auto`,
      transform: `scaleX(${progress}%)`,
      transformOrigin: 'left',
      transition: 'transform 0.1s, height 0.4s, opacity 0.4s',
      zIndex: 999999,
    }"
  />
</template>

<script setup>
// eslint-disable-next-line
const properties = defineProps({
  isPageLoading: {
    type: Boolean,
    default: false,
    required: true,
  },

  throttle: {
    type: Number,
    default: 200,
  },

  duration: {
    type: Number,
    default: 2000,
  },

  height: {
    type: Number,
    default: 3,
  },

  color: {
    type: [String, Boolean],
    default: 'repeating-linear-gradient' +
      '(to right,#00dc82 0%,#34cdfe 50%,#0047e1 100%)',
  },

  estimatedProgress: {
    type: Function,
    default: () => (duration, elapsed) => {
      return (2 / Math.PI * 100) * Math.atan(elapsed / duration * 100 / 50)
    },
  },
})

const progress = ref(0)
const isLoading = ref(false)

const indicator = useLoadingIndicator({
  duration: properties.duration,
  throttle: properties.throttle
})

if (properties.isPageLoading) {
  indicator.start()
}

watch(() => properties.isPageLoading, (newValue) => {
  if (newValue) {
    indicator.start()
  } else {
    indicator.finish()
  }
})

function useLoadingIndicator(opts) {
  const step = computed(() => 1e4 / opts.duration)
  let _timer = null
  let _throttle = null

  const start = () => {
    clear()
    progress.value = 0

    if (opts.throttle && process.client) {
      _throttle = setTimeout(() => {
        isLoading.value = true
        _startTimer()
      }, opts.throttle)
    } else {
      isLoading.value = true
      _startTimer()
    }
  }
  const finish = () => {
    progress.value = 100
    _hide()
  }

  const clear = () => {
    clearInterval(_timer)
    clearTimeout(_throttle)

    _timer = null
    _throttle = null
  }

  const _increase = (num) => {
    progress.value = Math.min(100, progress.value + num)
  }

  const _hide = () => {
    clear()

    if (process.client) {
      setTimeout(() => {
        isLoading.value = false

        setTimeout(() => {
          progress.value = 0
        }, 400)
      }, 500)
    }
  }

  const _startTimer = () => {
    if (process.client) {
      _timer = setInterval(() => {
        _increase(step.value)
      }, 100)
    }
  }

  return {
    progress,
    isLoading,
    start,
    finish,
    clear
  }
}
</script>

<style lang="scss" scoped></style>

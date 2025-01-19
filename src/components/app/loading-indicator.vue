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

<script setup lang="ts">
import type {
  LoadingIndicatorProperties,
  LoadingIndicatorOptions,
} from '@/interfaces/app/general.interface';

const properties = withDefaults(defineProps<LoadingIndicatorProperties>(), {
  isPageLoading: undefined,
  throttle: 200,
  duration: 2000,
  height: 3,
  color: 'repeating-linear-gradient' +
    '(to right,#00dc82 0%,#34cdfe 50%,#0047e1 100%)',
  estimatedProgress: () => (duration: number, elapsed: number) => {
    return (2 / Math.PI * 100) * Math.atan(elapsed / duration * 100 / 50);
  },
});

const progress = ref(0);
const isLoading = ref(false);

const indicator = useLoadingIndicator({
  duration: properties.duration,
  throttle: properties.throttle,
});

if (properties.isPageLoading) {
  indicator.start();
}

watch(() => properties.isPageLoading, (newValue) => {
  if (newValue) {
    indicator.start();
  } else {
    indicator.finish();
  }
});

function useLoadingIndicator(options: LoadingIndicatorOptions) {
  const step = computed(() => 1e4 / options.duration);
  let _timer: NodeJS.Timeout|null;
  let _throttle: NodeJS.Timeout|null;

  const start = () => {
    clear();
    progress.value = 0;

    if (options.throttle && import.meta.client) {
      _throttle = setTimeout(() => {
        isLoading.value = true;
        _startTimer();
      }, options.throttle);
    } else {
      isLoading.value = true;
      _startTimer();
    }
  };
  const finish = () => {
    progress.value = 100;
    _hide();
  };

  const clear = () => {
    clearInterval(_timer!);
    clearTimeout(_throttle!);

    _timer = null;
    _throttle = null;
  };

  const _increase = (number: number) => {
    progress.value = Math.min(100, progress.value + number);
  };

  const _hide = () => {
    clear();

    if (import.meta.client) {
      setTimeout(() => {
        isLoading.value = false;

        setTimeout(() => {
          progress.value = 0;
        }, 400);
      }, 500);
    }
  };

  const _startTimer = () => {
    if (import.meta.client) {
      _timer = setInterval(() => {
        _increase(step.value);
      }, 100);
    }
  };

  return {
    progress,
    isLoading,
    start,
    finish,
    clear,
  };
}
</script>

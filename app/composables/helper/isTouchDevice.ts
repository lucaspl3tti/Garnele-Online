export default function (): boolean {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

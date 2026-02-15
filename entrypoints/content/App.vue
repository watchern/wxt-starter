<script setup>
import { computePosition, offset, flip, shift } from '@floating-ui/dom'
import { useResizeObserver } from '@vueuse/core'

let button
let tooltip
const position = ref({})
function update () {
  computePosition(button, tooltip, {
    placement: 'top-start',
    middleware: [offset(4), flip(), shift({ padding: 16 })]
  }).then(({ x, y, placement, middlewareData }) => {
    position.value = {
      left: `${x}px`,
      top: `${y}px`
    }
  })
}

function tooltipDisplay() {
  console.log(tooltip)
  console.log(tooltip.style)
  console.log(tooltip.style.display)
  if (tooltip.style.display === 'block') {
    tooltip.style.display = 'none'
  } else {
    tooltip.style.display = 'block'
  }
  update()
}

onMounted(async () => {
  await nextTick()
  button = document.querySelector('#SIvCob')
  tooltip = document.querySelector('wxt-starter')?.shadowRoot?.querySelector('#extension-popover')
  button?.addEventListener('click', tooltipDisplay)
  console.log('inject-mounted')
})
onUnmounted(() => {
  button.removeEventListener('click', tooltipDisplay)
})
useResizeObserver(document.documentElement, update)
</script>

<template>
  <div id="extension-popover" class="fixed hidden bg-body" :style="position">Hello world {{ $t('extensionName') }}</div>
</template>

<style scoped></style>

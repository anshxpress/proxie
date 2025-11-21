<script lang="ts">
  // import global styles so Tailwind + shadcn tokens apply app-wide
  import "../app.css";

  // keep your favicon import
  import favicon from '$lib/assets/favicon.svg';

  // SvelteKit layout props are normally provided as `export let data`
  // Use <slot /> in Svelte 5 instead of the old children/render API
  export let data;
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<slot />

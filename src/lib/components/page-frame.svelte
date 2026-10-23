<script lang="ts">
	import type { Snippet } from 'svelte';
	import { site } from '#lib/site.js';

	let { title, children }: { title: string; children: Snippet } = $props();
</script>

<svelte:head>
	<title>{title} · {site.name}</title>
</svelte:head>

<main class="mx-auto w-full max-w-[96rem] flex-1 px-5 py-10 md:px-8 md:py-12 lg:px-16 xl:py-20">
	<h1 class="text-4xl tracking-tight md:text-7xl md:tracking-[-1.8px]">{title}</h1>
	<div class="mt-10 max-w-2xl">
		{@render children()}
	</div>
</main>

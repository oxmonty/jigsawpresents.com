<script lang="ts">
	import './layout.css';
	import SiteHeader from '#lib/components/site-header.svelte';
	import { site } from '#lib/site.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" type="image/webp" href="/logo.webp" />
	<meta name="theme-color" content="#fafafa" />
</svelte:head>

<div class="flex min-h-dvh flex-col bg-paper font-sans text-ink">
	<SiteHeader />

	{@render children()}

	<footer class="border-t border-rule bg-band p-12 text-center text-sm text-ink-muted">
		&copy; {new Date().getFullYear()}
		{site.name}
	</footer>
</div>

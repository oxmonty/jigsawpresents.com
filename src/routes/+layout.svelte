<script lang="ts">
	import { injectAnalytics } from '@vercel/analytics/sveltekit';
	import './layout.css';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	injectAnalytics();
</script>

<svelte:head>
	<link rel="icon" type="image/png" sizes="192x192" href="/icon.png" />
	<link rel="apple-touch-icon" href="/icon.png" />
	<meta name="theme-color" content="#ffffff" />
</svelte:head>

{@render children()}

<script lang="ts">
	import './layout.css';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" type="image/png" sizes="192x192" href="/icon.png" />
	<link rel="apple-touch-icon" href="/icon.png" />
	<meta name="theme-color" content="#fafafa" />
</svelte:head>

{@render children()}

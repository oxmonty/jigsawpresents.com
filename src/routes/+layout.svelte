<script lang="ts">
	import './layout.css';
	import { resolve } from '$app/paths';
	import favicon from '#lib/assets/favicon.svg';
	import { site } from '#lib/site.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="theme-color" content="#fafafa" />
</svelte:head>

<div class="flex min-h-dvh flex-col bg-paper font-sans text-ink">
	<header class="border-b border-rule-strong">
		<nav class="flex items-center justify-between bg-band px-4 py-5 min-[900px]:py-0 md:px-7">
			<div class="flex items-center gap-3 min-[900px]:gap-10">
				<a
					href={resolve('/')}
					class="flex items-center gap-3 pr-8 font-semibold min-[900px]:border-r"
				>
					<img src="/artwork.webp" alt="" width="40" height="40" class="rounded-full" />
					{site.name}
				</a>
				<ul class="hidden items-center gap-6 font-medium min-[900px]:flex lg:gap-10">
					<li><a href="#episodes" class="block py-7">Episodes</a></li>
					<li><a href="#about" class="block py-7">About</a></li>
				</ul>
			</div>
			<a
				href={site.youtube}
				target="_blank"
				rel="noopener noreferrer"
				class="rounded-md bg-ink px-4 py-2 text-sm font-bold whitespace-nowrap text-paper lg:text-base"
			>
				+ Subscribe
			</a>
		</nav>
	</header>

	{@render children()}

	<footer class="border-t border-rule bg-band p-12 text-center text-sm text-ink-muted">
		&copy; {new Date().getFullYear()}
		{site.name}
	</footer>
</div>

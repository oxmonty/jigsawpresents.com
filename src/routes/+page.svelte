<script lang="ts">
	import { resolve } from '$app/paths';
	import ContributorCard from '#lib/components/contributor-card.svelte';
	import EpisodeRow from '#lib/components/episode-row.svelte';
	import { site } from '#lib/site.js';
</script>

<svelte:head>
	<title>{site.name}</title>
	<meta name="description" content={site.description} />
	<meta property="og:title" content={site.name} />
	<meta property="og:description" content={site.description} />
	<meta property="og:image" content="/artwork.webp" />
</svelte:head>

<main
	class="mx-auto grid w-full max-w-[96rem] flex-1 grid-cols-1 gap-0 px-0 py-0 md:grid-cols-[225px_minmax(100px,1fr)] md:gap-10 md:px-8 md:py-12 lg:px-16 xl:grid-cols-[300px_minmax(100px,1fr)] xl:gap-20 xl:py-20"
>
	<div>
		<div class="border-b border-rule bg-band md:border-none md:bg-inherit">
			<img
				src="/artwork.webp"
				alt="{site.name} artwork"
				width="600"
				height="600"
				fetchpriority="high"
				class="mx-auto h-auto w-[200px] rounded-lg drop-shadow-md md:w-full"
			/>
			<h1 class="block px-5 pt-4 text-center text-4xl tracking-tight md:hidden">{site.name}</h1>
			<div class="px-5 py-5 md:px-0 md:pb-0">
				<p>{site.description}</p>
				<p class="mt-5 text-sm text-ink-muted">Since 2026 &bull; {site.episodes.length} episodes</p>
			</div>
		</div>
	</div>

	<div>
		<h1 class="hidden text-7xl tracking-[-1.8px] md:block">{site.name}</h1>
		<div
			class="grid grid-cols-1 gap-10 px-5 pt-10 md:px-0 xl:grid-cols-[minmax(100px,1fr)_260px] xl:gap-20"
		>
			<section>
				<h2 class="text-xl font-semibold md:text-2xl">Latest Episodes</h2>
				<div class="divide-y divide-rule-strong">
					{#each site.episodes.slice(0, 5) as episode (episode.title)}
						<EpisodeRow {episode} />
					{/each}
				</div>
				<div class="py-8 text-center">
					<a
						href={resolve('/episodes')}
						class="inline-block rounded-md bg-ink px-4 py-2 font-semibold text-paper"
					>
						See All Episodes
					</a>
				</div>

				<h2 class="pt-10 text-xl font-semibold md:pt-16 md:text-2xl">Contributors</h2>
				<div class="flex flex-col gap-5 pt-5">
					{#each site.contributors as contributor (contributor.name)}
						<ContributorCard {contributor} />
					{/each}
				</div>
			</section>

			<aside class="border-rule-strong pt-2 xl:border-l xl:px-8">
				<h2 class="text-xl font-semibold">Follow</h2>
				<a
					href={site.youtube}
					target="_blank"
					rel="noopener noreferrer"
					class="mt-2 flex items-center gap-2 py-2"
				>
					<svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28">
						<rect width="28" height="28" rx="6" fill="#ff0000" />
						<path d="M11 8.5v11l9-5.5z" fill="#fff" />
					</svg>
					YouTube
				</a>
			</aside>
		</div>
	</div>
</main>

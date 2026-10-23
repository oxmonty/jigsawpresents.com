<script lang="ts">
	import type { Episode } from '#lib/site.js';

	let { episode }: { episode: Episode } = $props();

	const date = $derived(
		new Date(episode.date).toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: '2-digit'
		})
	);
</script>

<div class="flex gap-4 py-5 md:py-8">
	<a
		href={episode.url}
		target="_blank"
		rel="noopener noreferrer"
		aria-label="Play {episode.title}"
		class="flex size-12 shrink-0 items-center justify-center rounded-full bg-ink"
	>
		<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
			<path d="M5 3v12l10-6z" fill="#fff" />
		</svg>
	</a>
	<a href={episode.url} target="_blank" rel="noopener noreferrer" class="w-full">
		<h3 class="text-xl font-semibold">{episode.title}</h3>
		<p class="mt-2 line-clamp-3">{episode.description}</p>
		<p class="mt-4 text-[13px] leading-4 text-ink-muted">
			{date} <span class="mx-2" aria-hidden="true">&bull;</span>
			{episode.duration}
		</p>
	</a>
</div>

<script lang="ts">
	import EpisodeRow from '#lib/components/episode-row.svelte';
	import PageFrame from '#lib/components/page-frame.svelte';
	import { site } from '#lib/site.js';
</script>

<PageFrame title="Episodes">
	<p class="text-sm text-ink-muted">{site.episodes.length} episodes</p>
	<div class="divide-y divide-rule-strong">
		{#each site.episodes as episode (episode.title)}
			<EpisodeRow {episode} />
		{/each}
	</div>
</PageFrame>

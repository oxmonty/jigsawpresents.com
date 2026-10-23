<script lang="ts">
	import PageFrame from '#lib/components/page-frame.svelte';
	import { site } from '#lib/site.js';
</script>

<PageFrame title="About">
	<p>{site.description}</p>
	<p class="mt-5 text-sm text-ink-muted">Launching 2027 &bull; YouTube</p>
</PageFrame>

<script lang="ts">
	import type { Contributor } from '#lib/site.js';

	let { contributor }: { contributor: Contributor } = $props();
</script>

<a
	href={contributor.url}
	target="_blank"
	rel="noopener noreferrer"
	class="flex items-center gap-4 rounded-lg border border-rule-strong p-6"
>
	<img
		src={contributor.image}
		alt={contributor.name}
		width="80"
		height="80"
		class="size-20 shrink-0 rounded-full bg-band object-cover"
	/>
	<div>
		<p class="text-lg font-semibold">{contributor.name}</p>
		<span
			class="mt-1 inline-block rounded-full bg-rule-strong px-2.5 py-1 text-xs font-semibold text-ink-soft"
			>{contributor.role}</span
		>
	</div>
</a>

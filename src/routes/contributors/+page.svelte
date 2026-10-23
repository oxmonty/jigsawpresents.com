<script lang="ts">
	import PageFrame from '#lib/components/page-frame.svelte';
	import { site } from '#lib/site.js';
</script>

<PageFrame title="Contributors">
	<div class="flex flex-col gap-10 md:gap-20">
		{#each site.contributors as contributor (contributor.name)}
			<article class="flex flex-col gap-6 sm:flex-row sm:gap-12">
				<div class="flex shrink-0 flex-col items-center gap-3">
					<img
						src={contributor.image}
						alt={contributor.name}
						width="144"
						height="144"
						class="size-36 rounded-full bg-band object-cover"
					/>
					<span class="rounded-full bg-rule-strong px-3 py-1 font-semibold text-ink-soft"
						>{contributor.role}</span
					>
				</div>
				<div>
					<h2 class="text-3xl font-semibold">{contributor.name}</h2>
					<p class="mt-3">{contributor.bio}</p>
					<a
						href={contributor.url}
						target="_blank"
						rel="noopener noreferrer"
						class="mt-5 inline-block underline underline-offset-4">{contributor.url}</a
					>
				</div>
			</article>
		{/each}
	</div>
</PageFrame>

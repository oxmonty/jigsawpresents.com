<script lang="ts">
	import PageFrame from '#lib/components/page-frame.svelte';
	import { site } from '#lib/site.js';
</script>

<PageFrame title="Contributors">
	<div class="flex flex-col gap-12">
		{#each site.contributors as contributor (contributor.name)}
			<article class="flex flex-col gap-6 sm:flex-row sm:gap-10">
				<div class="flex shrink-0 flex-col items-center gap-3">
					<img
						src={contributor.image}
						alt={contributor.name}
						width="100"
						height="100"
						class="size-25 rounded-full bg-band object-cover"
					/>
					<span class="rounded-full bg-rule-strong px-2.5 py-0.5 text-sm">{contributor.role}</span>
				</div>
				<div>
					<h2 class="text-2xl font-bold">{contributor.name}</h2>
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

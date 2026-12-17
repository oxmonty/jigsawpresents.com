<script lang="ts">
	import icon from '../../assets/icon.svg?inline';

	const localVideo = import.meta.env.DEV && import.meta.env.VITE_LOCAL_VIDEO;
	const name = 'Jigsaw Presents';
	const title = 'Jigsaw Presents · Film, Music, Games and Culture';
	const description =
		'An audio-first production exploring the curious stories and hidden artistry behind film, music, games, and culture. Coming in 2027.';
	const youtube = 'https://www.youtube.com/channel/UCx8iHEGQMyeInLgPQ81-EJA?sub_confirmation=1';
	const origin = 'https://jigsawpresents.com';
	const canonical = origin + '/';
	const image = origin + '/jigsaw-presents.png';
	const website = {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		name,
		url: origin,
		description,
		image,
		sameAs: youtube.split('?')[0],
		creator: { '@type': 'Person', name: 'Patrick Prunty', url: 'https://patrickprunty.com' }
	};
	// Keep the closing tag out of the Svelte script block.
	// eslint-disable-next-line no-useless-escape
	const structuredData = `<script type="application/ld+json">${JSON.stringify(website).replaceAll('<', '\\u003c')}<\/script>`;
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="2126" />
	<meta property="og:image:height" content="1335" />
	<meta property="og:image:alt" content="Jigsaw Presents logo" />
	<meta name="twitter:card" content="summary_large_image" />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON escapes every opening angle bracket -->
	{@html structuredData}
</svelte:head>

<main
	class="mx-auto flex min-h-dvh max-w-xl flex-col items-start justify-center bg-paper px-4 py-10 font-sans text-ink"
>
	<h1
		class="flex items-center gap-[0.4em] text-[min(8vw,2.25rem)] leading-none font-medium tracking-tight"
	>
		<img src={icon} alt="" width="70" height="70" class="size-[min(12.3vw,70px)] shrink-0" />
		{name}
	</h1>
	{#if localVideo}
		<video
			src={localVideo}
			aria-label="Solar eruption filmed by NASA’s Solar Dynamics Observatory"
			autoplay
			muted
			loop
			playsinline
			controls
			class="mt-6 aspect-video w-full"
		></video>
	{:else}
		<img
			src="/jigsaw-presents.png"
			alt="Jigsaw Presents video coming soon"
			width="2126"
			height="1335"
			class="mt-6 aspect-video w-full border border-ink/10 object-cover"
		/>
	{/if}
	<p class="mt-6 leading-relaxed">{description}</p>
	<hr
		class="mt-6 h-[2px] w-full border-0 bg-[radial-gradient(circle,currentColor_1px,transparent_1px)] bg-size-[8px_2px] text-ink/30"
	/>
	{#if import.meta.env.DEV}
		<ol
			aria-label="Video titles"
			class="mt-6 list-decimal space-y-3 pl-6 font-medium marker:text-ink/50"
		>
			<li>Needle drops — how one song can rewrite a scene</li>
			<li>Dublin, 1991 — the year the city found its sound</li>
			<li>Why every trailer sounds the same</li>
		</ol>
	{/if}
	<a
		href={youtube}
		target="_blank"
		rel="noopener noreferrer"
		class="mt-6 font-medium hover:opacity-70"
	>
		YouTube<span aria-hidden="true">&#8599;</span>
	</a>
</main>

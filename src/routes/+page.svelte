<script lang="ts">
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
	class="flex min-h-dvh flex-col items-center justify-center bg-paper px-4 text-center font-sans text-ink"
>
	<h1 class="text-2xl font-medium tracking-tight">{name}</h1>
	<p class="mt-3 max-w-md leading-relaxed text-balance">{description}</p>
	<a
		href={youtube}
		target="_blank"
		rel="noopener noreferrer"
		class="mt-6 underline underline-offset-4 hover:no-underline"
	>
		YouTube<span aria-hidden="true">&#8599;</span>
	</a>
</main>

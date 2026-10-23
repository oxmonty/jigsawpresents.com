export interface Contributor {
	name: string;
	role: string;
	image: string;
	bio: string;
	url: string;
}

export interface Episode {
	title: string;
	description: string;
	date: string;
	duration: string;
	url: string;
}

export const site = {
	name: 'Jigsaw Presents',
	description:
		'Video essays on the stories, sounds, and scenes shaping culture. Deep dives into the music, films, and moments that made the moment.',
	youtube: 'https://www.youtube.com/channel/UCx8iHEGQMyeInLgPQ81-EJA?sub_confirmation=1',
	contributors: [
		{
			name: 'Patrick Prunty',
			role: 'Host',
			image: '/contributors/patrick-prunty.svg',
			bio: 'Patrick Prunty is a software engineer and writer based in London, originally from Dublin. He created Jigsaw Presents to explore the stories, sounds, and scenes shaping culture.',
			url: 'https://patrickprunty.com'
		}
	] satisfies Contributor[],
	// ponytail: mock episodes until the channel launches; replace with real uploads.
	episodes: [
		{
			title: 'Needle drops — how one song can rewrite a scene',
			description:
				'From Scorsese to Sofia Coppola, a look at the moments where a pop record walked into a film and never left. Why some needle drops become the scene, and others just score it.',
			date: '2026-10-15',
			duration: '24:18',
			url: 'https://www.youtube.com/channel/UCx8iHEGQMyeInLgPQ81-EJA'
		},
		{
			title: 'The last video shop — a street-level history of rental culture',
			description:
				'Before the algorithm, there was the shelf. How a few thousand shops shaped what a generation watched, and what was lost when the lights went out.',
			date: '2026-09-24',
			duration: '31:05',
			url: 'https://www.youtube.com/channel/UCx8iHEGQMyeInLgPQ81-EJA'
		},
		{
			title: 'Dublin, 1991 — the year the city found its sound',
			description:
				'A small scene, a handful of venues, and the records that came out of them. Tracing how a city with no industry built one from the ground up.',
			date: '2026-09-03',
			duration: '27:42',
			url: 'https://www.youtube.com/channel/UCx8iHEGQMyeInLgPQ81-EJA'
		},
		{
			title: 'Why every trailer sounds the same',
			description:
				'The braaam, the slow cover, the drum hit on the title card. An anatomy of the modern trailer, and the handful of editors and composers who set the template.',
			date: '2026-08-13',
			duration: '19:56',
			url: 'https://www.youtube.com/channel/UCx8iHEGQMyeInLgPQ81-EJA'
		},
		{
			title: 'The B-side — what gets left off the record, and why it matters',
			description:
				'Outtakes, flips, and the songs that only the obsessives know. On the strange afterlife of music that was never meant to be the point.',
			date: '2026-07-23',
			duration: '22:30',
			url: 'https://www.youtube.com/channel/UCx8iHEGQMyeInLgPQ81-EJA'
		}
	] satisfies Episode[]
};

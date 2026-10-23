export interface Contributor {
	name: string;
	role: string;
	image: string;
	bio: string;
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
	] satisfies Contributor[]
};

<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { site } from '#lib/site.js';

	const tabs = [
		{ href: resolve('/episodes'), label: 'Episodes' },
		{ href: resolve('/contributors'), label: 'Contributors' },
		{ href: resolve('/about'), label: 'About' }
	];

	const isActive = (href: string) => page.url.pathname === href;
</script>

<header class="bg-band">
	<nav class="flex items-center justify-between px-4 py-5 min-[900px]:py-0 md:px-7">
		<div class="flex items-center gap-3 min-[900px]:gap-10">
			<a
				href={resolve('/')}
				class="flex items-center gap-3 font-semibold min-[900px]:border-r min-[900px]:border-rule-strong min-[900px]:pr-8"
			>
				<img src="/logo.webp" alt="" width="40" height="40" class="rounded-full" />
				{site.name}
			</a>
			<ul
				class="hidden items-center gap-6 text-sm font-medium min-[900px]:flex lg:gap-10 lg:text-base"
			>
				{#each tabs as tab (tab.href)}
					<li>
						<a
							href={tab.href}
							aria-current={isActive(tab.href) ? 'page' : undefined}
							class="block px-5 py-7 aria-[current=page]:shadow-[inset_0_6px_0_0_var(--color-ink)]"
						>
							{tab.label}
						</a>
					</li>
				{/each}
			</ul>
		</div>
		<a
			href={site.youtube}
			target="_blank"
			rel="noopener noreferrer"
			class="rounded-md bg-ink px-4 py-2 text-sm font-semibold whitespace-nowrap text-paper lg:text-base"
		>
			+ Subscribe
		</a>
	</nav>
</header>

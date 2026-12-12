<script>
	import { onMount, tick } from 'svelte';

	export let label = 'Showcase reel';
	export let playLabel = 'Play showcase reel';
	export let pauseLabel = 'Pause showcase reel';
	export let muteLabel = 'Mute showcase reel';
	export let unmuteLabel = 'Unmute showcase reel';

	const SRC_MOBILE = '/videos/hero-reel-720p.mp4';
	const SRC_DESKTOP = '/videos/hero-reel-1080p.mp4';
	const POSTER = '/images/hero-poster.jpg';
	const DESKTOP_MQ = '(min-width: 768px)';

	let videoEl;
	let src = '';
	let paused = true;
	let muted = true;
	let reduceMotion = false;

	function desktopSrc() {
		return window.matchMedia(DESKTOP_MQ).matches ? SRC_DESKTOP : SRC_MOBILE;
	}

	async function applySrc(next, { play } = {}) {
		const needsReload = src !== next;
		src = next;
		await tick();
		if (!videoEl) return;
		if (needsReload) videoEl.load();
		if (play) {
			try {
				await videoEl.play();
				paused = false;
			} catch {
				paused = true;
			}
		} else {
			videoEl.pause();
			paused = true;
		}
	}

	onMount(() => {
		const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		const desktopQuery = window.matchMedia(DESKTOP_MQ);

		const syncMotion = () => {
			reduceMotion = motionQuery.matches;
			if (reduceMotion && videoEl && !videoEl.paused) {
				videoEl.pause();
				paused = true;
			}
		};

		syncMotion();
		applySrc(desktopSrc(), { play: !reduceMotion });

		const onViewportChange = () => {
			const wasPlaying = Boolean(videoEl && !videoEl.paused);
			applySrc(desktopSrc(), { play: wasPlaying });
		};

		motionQuery.addEventListener('change', syncMotion);
		desktopQuery.addEventListener('change', onViewportChange);

		return () => {
			motionQuery.removeEventListener('change', syncMotion);
			desktopQuery.removeEventListener('change', onViewportChange);
		};
	});

	function handlePlay() {
		paused = false;
	}

	function handlePause() {
		paused = true;
	}

	function togglePlayback() {
		if (!videoEl) return;
		if (videoEl.paused) {
			videoEl.play().then(() => {
				paused = false;
			}).catch(() => {
				paused = true;
			});
			return;
		}
		videoEl.pause();
		paused = true;
	}

	function toggleMute() {
		muted = !muted;
		if (videoEl) videoEl.muted = muted;
	}
</script>

<div class="hero-reel">
	<div class="hero-reel__frame">
		<video
			bind:this={videoEl}
			class="hero-reel__video"
			poster={POSTER}
			src={src || undefined}
			autoplay={!reduceMotion && Boolean(src)}
			{muted}
			loop
			playsinline
			preload="metadata"
			aria-label={label}
			on:play={handlePlay}
			on:pause={handlePause}
		></video>

		<div class="hero-reel__controls" role="group" aria-label={label}>
			<button
				type="button"
				class="hero-reel__control"
				aria-label={paused ? playLabel : pauseLabel}
				on:click={togglePlayback}
			>
				{#if paused}
					<svg class="hero-reel__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
						<path d="M8 5.75v12.5L18.5 12 8 5.75Z" fill="currentColor" />
					</svg>
				{:else}
					<svg class="hero-reel__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
						<rect x="7" y="6" width="3.25" height="12" rx="0.75" fill="currentColor" />
						<rect x="13.75" y="6" width="3.25" height="12" rx="0.75" fill="currentColor" />
					</svg>
				{/if}
			</button>
			<button
				type="button"
				class="hero-reel__control"
				aria-label={muted ? unmuteLabel : muteLabel}
				on:click={toggleMute}
			>
				{#if muted}
					<svg class="hero-reel__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
						<path
							d="M4.5 9.75h3.1L12 6.4v11.2l-4.4-3.35H4.5V9.75Z"
							stroke="currentColor"
							stroke-width="1.6"
							stroke-linejoin="round"
						/>
						<path
							d="M16.2 9.2 20 13m0-3.8-3.8 3.8"
							stroke="currentColor"
							stroke-width="1.6"
							stroke-linecap="round"
						/>
					</svg>
				{:else}
					<svg class="hero-reel__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
						<path
							d="M4.5 9.75h3.1L12 6.4v11.2l-4.4-3.35H4.5V9.75Z"
							stroke="currentColor"
							stroke-width="1.6"
							stroke-linejoin="round"
						/>
						<path
							d="M16 9.4a4.2 4.2 0 0 1 0 5.2M18.35 7.5a7 7 0 0 1 0 9"
							stroke="currentColor"
							stroke-width="1.6"
							stroke-linecap="round"
						/>
					</svg>
				{/if}
			</button>
		</div>
	</div>
</div>

<style lang="scss">
	@import './style/hero-reel.scss';
</style>

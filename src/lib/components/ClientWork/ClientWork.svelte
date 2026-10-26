<script>
	import m from '$lib/messages.js';
	import { resolveClientProjects } from '$lib/data/client-work.js';
	import FeaturedProjectCard from '../SelectedWork/FeaturedProjectCard.svelte';

	const clientProjects = resolveClientProjects(m);
</script>

<section id="websites" class="client-work" aria-labelledby="client-work-heading">
	<div class="client-work__header">
		<h4 id="client-work-heading" class="client-work__label">{m.stage_clientWork_label()}</h4>
		<p class="client-work__intro">{m.stage_clientWork_intro()}</p>
	</div>

	<div class="client-work__grid">
		{#each clientProjects as project (project.slug)}
			<FeaturedProjectCard
				category={project.category}
				title={project.title}
				logo={project.logo}
				statement={project.statement}
				meta={project.meta}
				slug={project.slug}
				caseStudyLabel={project.caseStudyLabel}
				visitSiteLabel={project.visitSiteLabel}
				projectHref={project.projectHref}
				showVisitSite={project.showVisitSite}
			/>
		{/each}
	</div>
</section>

<style lang="scss">
	@import './style/client-work.scss';
</style>

import projectDetails from '../../routes/portfolio/_portfolio.js';

/** Homepage client websites, ordered for display. Reuses portfolio slugs/hrefs. */
export const clientWorkConfig = [
	{ slug: 'tall-poppies', showVisitSite: true },
	{ slug: 'torque-sphere', showVisitSite: true }
];

/**
 * Resolve homepage client websites from portfolio data + section-specific copy.
 * @param {typeof import('$lib/messages.js').default} m
 */
export function resolveClientProjects(m) {
	return clientWorkConfig.map(({ slug, showVisitSite }) => {
		const project = projectDetails.find((entry) => entry.slug === slug);
		if (!project) {
			throw new Error(`Client project not found in portfolio data: ${slug}`);
		}

		return {
			slug: project.slug,
			title: m[`featured_${slug}_title`]?.() ?? project.title,
			logo: project.companyLogo,
			projectHref: project.projectHref,
			showVisitSite: Boolean(showVisitSite && project.projectHref),
			category: m[`featured_${slug}_category`](),
			statement: m[`featured_${slug}_statement`](),
			meta: m[`featured_${slug}_meta`](),
			caseStudyLabel: m.stage_selectedWork_viewCaseStudy(),
			visitSiteLabel: m.stage_selectedWork_visitSite()
		};
	});
}

import { fetchAllPresentations, fetchPresentation } from '#lib/presentations.ts';
import type { PageLoad, EntryGenerator } from './$types';
import { error } from '@sveltejs/kit';

/** Required for prerendering presentation without an index file */
export const entries: EntryGenerator = () => {
	const presentations = fetchAllPresentations();
	return presentations.map(({ slug }) => ({ slug }));
};

export const load: PageLoad = async ({ params }) => {
	const presentation = fetchPresentation(params.slug);
	if (presentation === undefined) {
		console.error('Presentation not found');
		error(404);
	}
	return {
		pageTitle: params.slug,
		content: presentation.default
	};
};

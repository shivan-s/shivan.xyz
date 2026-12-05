import { ImportMetaSchema } from '#lib/schemas.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	// NOTE: needs to be a string and start with `../` See: {@link https://vite.dev/guide/features#glob-import}
	const file = import.meta.glob('../../../../content/colophon/index.md', { eager: true });
	const about = ImportMetaSchema.parse(file['../../../../content/colophon/index.md']);
	return {
		pageTitle: 'Colophon',
		content: about.default
	};
};

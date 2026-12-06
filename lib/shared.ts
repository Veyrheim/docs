import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Veyrheim';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const frameworkGitConfig = {
  user: 'Veyrheim',
  repo: 'veyrheim',
  branch: 'main',
};

export const docsGitConfig = {
  user: 'Veyrheim',
  repo: 'docs',
  branch: 'main',
};

export interface ReleaseInfo {
  readonly version: string;
  readonly tag: string;
  readonly cliVersion: string;
  readonly cliTag: string;
  readonly releaseUrl: string;
}

export const latestRelease: ReleaseInfo = {
  version: '0.7.0',
  tag: 'v0.7.0',
  cliVersion: '0.7.0',
  cliTag: 'cli-v0.7.0',
  releaseUrl: `https://github.com/${frameworkGitConfig.user}/${frameworkGitConfig.repo}/releases/tag/v0.7.0`,
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}

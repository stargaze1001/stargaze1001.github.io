const configuredBase = import.meta.env.BASE_URL;
const basePath = configuredBase.endsWith('/') ? configuredBase : `${configuredBase}/`;
const externalOrFragment = /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i;

export function withBase(path: string): string {
  if (!path || externalOrFragment.test(path)) return path;

  const relativePath = path.replace(/^\/+/, '');
  return `${basePath}${relativePath}`;
}

export function stripBase(pathname: string): string {
  if (basePath === '/') return pathname;
  if (pathname === basePath.slice(0, -1)) return '/';
  if (pathname.startsWith(basePath)) return `/${pathname.slice(basePath.length)}`;
  return pathname;
}

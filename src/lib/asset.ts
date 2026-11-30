// GitHub Pages 项目站点部署在 /仓库名 下，静态资源必须带 basePath
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const asset = (path: string) => `${basePath}${path.startsWith('/') ? path : `/${path}`}`;

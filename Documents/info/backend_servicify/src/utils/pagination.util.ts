export interface PageParams {
  page: number;
  pageSize: number;
}

export function parsePageParams(query: Record<string, unknown>): PageParams {
  const page = Math.max(1, Number(query.page) || 1);
  const pageSize = Math.min(100, Math.max(1, Number(query.page_size) || 20));
  return { page, pageSize };
}

export function toOffsetLimit({ page, pageSize }: PageParams): { offset: number; limit: number } {
  return { offset: (page - 1) * pageSize, limit: pageSize };
}

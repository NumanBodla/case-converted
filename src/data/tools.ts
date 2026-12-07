import { HOMEPAGE_DATA, SILO1_TOOLS } from './toolsSilo1';
import { SILO2_TOOLS } from './toolsSilo2';
import { SILO3_TOOLS } from './toolsSilo3';
import { SILO4_TOOLS } from './toolsSilo4';
import { ToolPageData } from './types';

export { HOMEPAGE_DATA, SILO1_TOOLS, SILO2_TOOLS, SILO3_TOOLS, SILO4_TOOLS };

export const ALL_TOOL_PAGES: ToolPageData[] = [
  ...SILO1_TOOLS,
  ...SILO2_TOOLS,
  ...SILO3_TOOLS,
  ...SILO4_TOOLS,
];

export const TOOL_BY_SLUG: Record<string, ToolPageData> = Object.fromEntries(
  ALL_TOOL_PAGES.map((tool) => [tool.slug, tool])
);

export function getToolByPath(canonicalPath: string): ToolPageData | undefined {
  if (canonicalPath === '/') return HOMEPAGE_DATA;
  return ALL_TOOL_PAGES.find((t) => t.canonicalPath === canonicalPath);
}

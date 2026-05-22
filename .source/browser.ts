// @ts-nocheck
import { browser } from 'fumadocs-mdx/runtime/browser';
import type * as Config from '../source.config';

const create = browser<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>();
const browserCollections = {
  docs: create.doc("docs", {"core.mdx": () => import("../content/docs/core.mdx?collection=docs"), "index.mdx": () => import("../content/docs/index.mdx?collection=docs"), "adapters/index.mdx": () => import("../content/docs/adapters/index.mdx?collection=docs"), "adapters/typebox.mdx": () => import("../content/docs/adapters/typebox.mdx?collection=docs"), "adapters/valibot.mdx": () => import("../content/docs/adapters/valibot.mdx?collection=docs"), "adapters/zod.mdx": () => import("../content/docs/adapters/zod.mdx?collection=docs"), "components/auto-form.mdx": () => import("../content/docs/components/auto-form.mdx?collection=docs"), "components/auto-table.mdx": () => import("../content/docs/components/auto-table.mdx?collection=docs"), "components/index.mdx": () => import("../content/docs/components/index.mdx?collection=docs"), }),
};
export default browserCollections;
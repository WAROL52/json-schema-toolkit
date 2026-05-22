// @ts-nocheck
import * as __fd_glob_8 from "../content/docs/components/index.mdx?collection=docs"
import * as __fd_glob_7 from "../content/docs/components/auto-table.mdx?collection=docs"
import * as __fd_glob_6 from "../content/docs/components/auto-form.mdx?collection=docs"
import * as __fd_glob_5 from "../content/docs/adapters/zod.mdx?collection=docs"
import * as __fd_glob_4 from "../content/docs/adapters/valibot.mdx?collection=docs"
import * as __fd_glob_3 from "../content/docs/adapters/typebox.mdx?collection=docs"
import * as __fd_glob_2 from "../content/docs/adapters/index.mdx?collection=docs"
import * as __fd_glob_1 from "../content/docs/index.mdx?collection=docs"
import * as __fd_glob_0 from "../content/docs/core.mdx?collection=docs"
import { server } from 'fumadocs-mdx/runtime/server';
import type * as Config from '../source.config';

const create = server<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>({"doc":{"passthroughs":["extractedReferences"]}});

export const docs = await create.docs("docs", "content/docs", {}, {"core.mdx": __fd_glob_0, "index.mdx": __fd_glob_1, "adapters/index.mdx": __fd_glob_2, "adapters/typebox.mdx": __fd_glob_3, "adapters/valibot.mdx": __fd_glob_4, "adapters/zod.mdx": __fd_glob_5, "components/auto-form.mdx": __fd_glob_6, "components/auto-table.mdx": __fd_glob_7, "components/index.mdx": __fd_glob_8, });
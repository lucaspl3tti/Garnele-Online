import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { defineNuxtModule } from '@nuxt/kit';

/**
 * @wpnuxt/blocks overwrites app/.queries/fragments/ during module setup
 * (after @wpnuxt/core has already merged extend/ overrides).
 * This module runs right after @wpnuxt/blocks and restores fields that
 * @wpnuxt/blocks strips from the Page and Post fragments.
 *
 * It also patches @wpnuxt/core's runtime queries to remove the `asPreview`
 * argument which is not supported without the WP Preview plugin. nuxt-graphql-client
 * scans all Nuxt layer srcDirs (including node_modules) for GQL documents, so the
 * patch must be applied to the source files directly, not only to the merged .queries/.
 */
export default defineNuxtModule({
  meta: { name: 'patch-wpnuxt-page-fragment' },
  setup(_options, nuxt) {
    // Patch @wpnuxt/core runtime queries: remove asPreview argument from PageById/PostById.
    // nuxt-graphql-client scans the @wpnuxt/core layer srcDir directly, so the merged
    // .queries/ overrides alone are not sufficient — the node_modules source must be patched.
    const wpnuxtQueriesDir = join(
      nuxt.options.rootDir,
      'node_modules/@wpnuxt/core/dist/runtime/queries',
    );

    const pagesGqlPath = join(wpnuxtQueriesDir, 'Pages.gql');
    if (existsSync(pagesGqlPath)) {
      let content = readFileSync(pagesGqlPath, 'utf-8');
      if (content.includes('asPreview')) {
        content = content
          .replace(
            'query PageById($id: ID!, $asPreview: Boolean = false) {',
            'query PageById($id: ID!) {',
          )
          .replace(
            '  page(id: $id, idType: DATABASE_ID, asPreview: $asPreview) {',
            '  page(id: $id, idType: DATABASE_ID) {',
          );
        writeFileSync(pagesGqlPath, content, 'utf-8');
      }
    }

    const postsGqlPath = join(wpnuxtQueriesDir, 'Posts.gql');
    if (existsSync(postsGqlPath)) {
      let content = readFileSync(postsGqlPath, 'utf-8');
      if (content.includes('asPreview')) {
        content = content
          .replace(
            'query PostById($id: ID!, $asPreview: Boolean = false) {',
            'query PostById($id: ID!) {',
          )
          .replace(
            '  post(id: $id, idType: DATABASE_ID, asPreview: $asPreview) {',
            '  post(id: $id, idType: DATABASE_ID) {',
          );
        writeFileSync(postsGqlPath, content, 'utf-8');
      }
    }
    // Patch Page fragment: add excerpt
    const pageFragmentPath = join(nuxt.options.srcDir, '.queries/fragments/Page.fragment.gql');
    if (existsSync(pageFragmentPath)) {
      let pageContent = readFileSync(pageFragmentPath, 'utf-8');
      if (!pageContent.includes('excerpt')) {
        pageContent = pageContent.replace(/(\s+title\n\})/, '\n  title\n  excerpt\n}');
        writeFileSync(pageFragmentPath, pageContent, 'utf-8');
      }
    }

    // Patch Post fragment: add databaseId to categories, author, tags
    const postFragmentPath = join(nuxt.options.srcDir, '.queries/fragments/Post.fragment.gql');
    if (existsSync(postFragmentPath)) {
      let postContent = readFileSync(postFragmentPath, 'utf-8');
      if (!postContent.includes('author')) {
        postContent = postContent.replace(
          '      id\n      name\n      uri',
          '      id\n      databaseId\n      name\n      uri',
        );
        postContent = postContent.replace(
          '  publishingDate\n  categories {',
          '  publishingDate\n  author {\n    node {\n      name\n    }\n  }\n' +
          '  tags {\n    nodes {\n      databaseId\n      name\n      slug\n    }\n  }\n' +
          '  categories {',
        );
        writeFileSync(postFragmentPath, postContent, 'utf-8');
      }
    }
  },
});

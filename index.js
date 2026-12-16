/**
 * dsh-nested-workspaces-cwd — Host half.
 *
 * This fork keeps the Host half empty: a child workspace is still a grouping
 * record in the plugin's Client storage. When the user configures a directory
 * for a child, the Client creates (or reuses) the real DSH Workspace for that
 * directory and hides it behind the child group, so new sessions are created
 * with that Workspace and run in its directory.
 *
 * The Host half exists only so the bundle is a well-formed DSH package.
 */

/** No Host services are needed. */
export const inject = []

/** Nothing to install on the Host. */
export function apply() {}

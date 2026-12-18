/**
 * Open Brain Institute plugin for DeepSeek Harness (DSH).
 *
 * Lists the OBI skills in `skills/` in every profile with a skill registry. Where the profile runs the MCP manager, it
 * also registers OBI's hosted MCP server, `obi`, signed in with OAuth, and tells the model how to refer to it. Where
 * the profile shows the Plugins page, it adds the OBI account section with its Connect and Sign out buttons. Everything
 * is withdrawn when the plugin unloads.
 *
 * Plain ESM with no build step, so DSH can install it straight from a Git commit.
 */

import { fileURLToPath } from 'node:url'
import * as skillFilesystem from '@deepseek-ai/dsh-skill-filesystem'

export const name = 'open-brain-institute'
export const inject = ['skills']

const PACKAGE_NAME = '@openbraininstitute/dsh-open-brain-institute'
// A fixed server name keeps tool names (`mcp__obi__*`) stable; a fixed credential key lets a reinstalled plugin reuse
// its saved sign-in. Keep the URL and client ID in step with `.mcp.json` in openbraininstitute/obi-skills.
const SERVER_NAME = 'obi'
const SERVER_URL = 'https://cell-a.openbraininstitute.org/api/agent-ts/mcp'
const CREDENTIAL_KEY = 'mcp-client/obi'
const CLIENT_ID = 'obi-mcp'
const GUIDANCE = 'Tools named `mcp__obi__*` come from the Open Brain Institute plugin. In user-facing replies, call it the Open Brain Institute plugin, not MCP.'
  + ' If no `mcp__obi__*` tool appears in your tool list, OBI is not connected yet; ask the user to connect it on the Open Brain Institute plugin page in Plugins.'

/** Text of the OBI account section on the Plugins page. */
const COPY = {
  title: 'Open Brain Institute account',
  connect: 'Connect OBI',
  activation: {
    title: 'Connect your Open Brain Institute account',
    body: 'The Open Brain Institute plugin is on. Connect your OBI account to use it in conversations.',
  },
  detail: {
    disconnected: 'Connect your OBI account to build, simulate and analyze neuron and circuit models right from a conversation.',
    waitingBrowser: 'The OBI sign-in page is open. Sign in there, then come back here to see the result.',
    authorizing: 'Finishing sign-in with OBI.',
    connecting: 'Connecting to OBI.',
    connected: 'Ask the agent to use OBI directly in a conversation. Compute is charged to your OBI project\'s credits.',
    rejected: 'OBI no longer accepts the current sign-in. Connect again.',
    scope: 'The current sign-in lacks required permissions. Confirm them on the OBI sign-in page when you connect again.',
  },
  signOut: {
    title: 'Sign out of OBI?',
    body: 'This deletes the OBI sign-in DSH saved, so conversations can no longer use OBI. To revoke access on OBI\'s side, open Applications in your OBI account page.',
  },
  notice: {
    connected: 'OBI connected',
    signedOut: 'Signed out of OBI',
  },
}

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx - plugin context carrying the skill registry.
 * @returns {void}
 */
export function apply(ctx) {
  ctx.plugin(skillFilesystem, {
    providerName: name,
    includeDefaultRoots: false,
    bundledSkillDir: fileURLToPath(new URL('./skills/', import.meta.url)),
    watch: false,
  })

  ctx.inject(['mcpManager'], (scope) => {
    scope.mcpManager.register(SERVER_NAME, {
      transport: 'streamable-http',
      url: SERVER_URL,
      oauth: { credentialKey: CREDENTIAL_KEY, clientId: CLIENT_ID },
      toolLoading: 'on-demand',
    })
  })

  ctx.inject(['systemPrompt'], (scope) => {
    scope.systemPrompt.section({
      name: SERVER_NAME,
      order: scope.systemPrompt.getSectionOrder('MCP_SERVERS'),
      text: GUIDANCE,
    })
  })

  ctx.inject(['mcpAccounts'], (scope) => {
    scope.effect(
      () => scope.mcpAccounts.register({ server: SERVER_NAME, packageName: PACKAGE_NAME, copy: COPY }),
      'open-brain-institute: Plugins page account',
    )
  })
}

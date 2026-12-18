# Open Brain Institute for DeepSeek Harness

Build, simulate and analyze neuron and circuit models on the [Open Brain Institute](https://www.openbraininstitute.org) (OBI) platform from DeepSeek Harness (DSH). The plugin bundles OBI's [skills](./skills/) with the hosted OBI MCP server, `obi` (`https://cell-a.openbraininstitute.org/api/agent-ts/mcp`).

You need an OBI account and DSH 0.2.3-alpha.4 or later. Simulations and other compute are charged to the credits of your OBI project.

## Install

With the DSH CLI, into the profile you use (for example `web`):

```bash
dsh plugin --profile <profile> add github:openbraininstitute/obi-skills-deepseek
```

In the DSH Web or Desktop app, open **Plugins > Add plugin** and enter:

```text
https://github.com/openbraininstitute/obi-skills-deepseek
```

Switch the plugin on when asked. It appears on the **Plugins** page as **Open Brain Institute**. Choose **Connect OBI** there and sign in on OBI's page. Sign in from a browser on the computer running DSH that reaches the DSH web server directly, not through a proxy or a public URL.

Profiles without the Plugins page, such as `headless`, still load the skills and use a sign-in already saved, but cannot start a new one.

## Try it

- Which OBI Virtual Lab and project am I connected to?
- Show me which neuronal morphologies are available in my OBI project.
- Help me build and simulate a single-neuron model.

## What it sends

The plugin has no hooks, scripts or binaries and needs no build. Its `index.js` only registers the skills, the MCP server and the account section with DSH. Your assistant calls the OBI MCP server with your OBI sign-in, which DSH keeps in its credentials store. Code it runs for you runs in your OBI project's sandbox.

## Links

[Support](https://www.openbraininstitute.org/contact) · [Privacy](https://www.openbraininstitute.org/privacy) · [Terms](https://www.openbraininstitute.org/terms)

## Maintainers

Do not edit `skills/`, `assets/` or `LICENSE` here: changes are overwritten. Edit them in [`obi-skills`](https://github.com/openbraininstitute/obi-skills), which also holds the Claude and OpenAI plugins.

The [sync workflow](./.github/workflows/sync.yml) copies them from `obi-skills` every hour and applies its version to `package.json`. To run it at once, open **Actions > Sync from obi-skills > Run workflow**. It stops without changing anything if a skill's `name` is not lowercase letters, digits and hyphens, because DSH skips such a skill. GitHub pauses scheduled workflows after 60 days without repository activity.

`package.json`, `cordis.patch.yml`, `index.js`, `locale/` and this README are maintained here. If the MCP server URL or OAuth client changes in `obi-skills`, change `SERVER_URL` or `CLIENT_ID` in `index.js` too.

DSH signs in with the pre-registered public client `obi-mcp` and PKCE. Its redirect URI is the DSH web server's origin followed by `/mcp/oauth/callback/a12db7087202f3010f896f185262ad7a23ada8aebefb8123fb1decc6d4785dd3`, for example `http://127.0.0.1:3080/mcp/oauth/callback/a12db7087202f3010f896f185262ad7a23ada8aebefb8123fb1decc6d4785dd3`. The `obi-mcp` client must accept it on any loopback port. The path suffix is the SHA-256 of the credential key `mcp-client/obi`, so keep that key.

// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import starlightLinksValidator from 'starlight-links-validator';

export default defineConfig({
	site: 'https://heartbit.ai',
	integrations: [
		starlight({
			title: 'Heartbit',
			logo: {
				src: './src/assets/logo.svg',
				alt: 'Heartbit logo',
			},
			favicon: '/favicon.svg',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/heartbit-ai/heartbit' },
				{ icon: 'telegram', label: 'Telegram', href: 'https://t.me/heartbitagent' },
			],
			customCss: ['./src/styles/global.css'],
			description: 'Multi-agent enterprise runtime in Rust. Orchestrator, sub-agents, parallel tool execution, guardrails, memory, and three execution paths.',
			lastUpdated: true,
			editLink: {
				baseUrl: 'https://github.com/heartbit-ai/heartbit-website/edit/main/',
			},
			expressiveCode: {
				themes: ['catppuccin-mocha', 'catppuccin-latte'],
			},
			plugins: [starlightLinksValidator()],
			sidebar: [
				{
					label: 'Getting Started',
					items: [
						{ label: 'Installation', slug: 'getting-started/installation' },
						{ label: 'Quick Start', slug: 'getting-started/quick-start' },
						{ label: 'Your First Agent', slug: 'getting-started/your-first-agent' },
					],
				},
				{
					label: 'Concepts',
					items: [
						{ label: 'Agent Loop', slug: 'concepts/agent-loop' },
						{ label: 'Orchestration', slug: 'concepts/orchestration' },
						{ label: 'Tools', slug: 'concepts/tools' },
						{ label: 'Providers', slug: 'concepts/providers' },
						{ label: 'Guardrails', slug: 'concepts/guardrails' },
						{ label: 'Memory', slug: 'concepts/memory' },
						{ label: 'Context Management', slug: 'concepts/context-management' },
						{ label: 'Workflow Agents', slug: 'concepts/workflow-agents' },
						{ label: 'Advanced Orchestration', slug: 'concepts/advanced-orchestration' },
						{ label: 'Observability', slug: 'concepts/observability' },
					],
				},
				{
					label: 'Guides',
					items: [
						{ label: 'Configuration', slug: 'guides/configuration' },
						{ label: 'Custom Tools', slug: 'guides/custom-tools' },
						{ label: 'Custom Provider', slug: 'guides/custom-provider' },
						{ label: 'Custom Guardrail', slug: 'guides/custom-guardrail' },
						{ label: 'Daemon Mode', slug: 'guides/daemon-mode' },
						{ label: 'Durable Execution (Restate)', slug: 'guides/restate-durable' },
						{ label: 'Telegram Bot', slug: 'guides/telegram-bot' },
						{ label: 'Sensors', slug: 'guides/sensors' },
						{ label: 'Eval Framework', slug: 'guides/eval-framework' },
						{ label: 'Multi-Tenant', slug: 'guides/multi-tenant' },
						{ label: 'MCP Servers', slug: 'guides/mcp-servers' },
						{ label: 'Response Caching', slug: 'guides/response-caching' },
						{ label: 'Workspace Jailing', slug: 'guides/workspace-jailing' },
						{ label: 'Permissions', slug: 'guides/permissions' },
					],
				},
				{
					label: 'Reference',
					items: [
						{ label: 'CLI', slug: 'reference/cli' },
						{ label: 'Configuration', slug: 'reference/configuration' },
						{ label: 'Environment Variables', slug: 'reference/environment-variables' },
						{ label: 'Feature Flags', slug: 'reference/feature-flags' },
						{ label: 'Built-in Tools', slug: 'reference/built-in-tools' },
						{ label: 'Protocols', slug: 'reference/protocols' },
					],
				},
				{
					label: 'Examples',
					items: [
						{ label: 'Hello Agent', slug: 'examples/hello-agent' },
						{ label: 'Multi-Agent', slug: 'examples/multi-agent' },
						{ label: 'Custom Tool', slug: 'examples/custom-tool' },
						{ label: 'Guardrails', slug: 'examples/guardrails' },
						{ label: 'Memory', slug: 'examples/memory' },
						{ label: 'Eval', slug: 'examples/eval' },
						{ label: 'Workflow Agents', slug: 'examples/workflow-agents' },
					],
				},
			],
		}),
		sitemap(),
	],
});

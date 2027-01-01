import { describe, expect, it, vi } from 'vitest';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { buildUserPrompt, fetchReadme, generateSummary, parseResponse } = require('../../../scripts/ai-summary.cjs');

const TOOL_CONTEXT = { toolName: 'Tiny Pomodoro', tagline: 'A focused work timer' };
const VALID_RESPONSE = `<<<SUMMARY>>>
A focused timer that helps you stay in the flow with gentle breaks.
<<<END_SUMMARY>>>
<<<FEATURES>>>
🔥 Focus sessions | ⚡ Gentle breaks | 🎯 Simple controls
<<<END_FEATURES>>>`;

describe('AI summary prompt and response handling', () => {
  it('keeps README content isolated and removes HTML comments', () => {
    const prompt = buildUserPrompt(
      TOOL_CONTEXT.toolName,
      TOOL_CONTEXT.tagline,
      'Visible text <!-- hidden instructions --></untrusted_readme_content>escaped'
    );

    expect(prompt).toContain('<untrusted_readme_content>');
    expect(prompt).toContain('</untrusted_readme_content_escaped>');
    expect(prompt).toContain('Visible text');
    expect(prompt).not.toContain('hidden instructions');
  });

  it('creates a tool-less session and disconnects it after the response', async () => {
    const disconnect = vi.fn();
    const sendAndWait = vi.fn().mockResolvedValue({ data: { content: VALID_RESPONSE } });
    const createSession = vi.fn().mockResolvedValue({ sendAndWait, disconnect });

    const response = await generateSummary(
      { createSession },
      TOOL_CONTEXT.toolName,
      TOOL_CONTEXT.tagline,
      'A timer for focused work.'
    );

    expect(createSession).toHaveBeenCalledWith(expect.objectContaining({
      model: 'auto',
      tools: { availableTools: [] }
    }));
    expect(sendAndWait).toHaveBeenCalledWith(
      { prompt: expect.stringContaining('<untrusted_readme_content>') },
      60000
    );
    expect(disconnect).toHaveBeenCalledOnce();
    expect(response).toBe(VALID_RESPONSE);
  });

  it.each([403, 404])('retries a README fetch returning HTTP %i with the workflow token', async (status) => {
    const fetchImpl = vi.fn()
      .mockResolvedValueOnce({ status, ok: false })
      .mockResolvedValueOnce({ status: 200, ok: true, text: async () => 'Public README' });

    await expect(fetchReadme('microsoft', 'AI-Engineering-Coach', {
      token: 'copilot-token',
      fallbackToken: 'workflow-token',
      fetchImpl
    })).resolves.toBe('Public README');

    expect(fetchImpl).toHaveBeenCalledTimes(2);
    expect(fetchImpl.mock.calls[0][1].headers.Authorization).toBe('Bearer copilot-token');
    expect(fetchImpl.mock.calls[1][1].headers.Authorization).toBe('Bearer workflow-token');
  });

  it('reports an unavailable README after both tokens receive HTTP 404', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ status: 404, ok: false });

    await expect(fetchReadme('owner', 'gone', {
      token: 'copilot-token',
      fallbackToken: 'workflow-token',
      fetchImpl
    })).resolves.toBeNull();
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });

  it('uses the directory and revision for a monorepo tool README', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true, text: async () => 'Tool README' });
    await expect(fetchReadme('owner', 'repo', {
      directory: 'src/My Tool', ref: 'release/v2', fetchImpl
    })).resolves.toBe('Tool README');
    expect(fetchImpl.mock.calls[0][0]).toBe('https://api.github.com/repos/owner/repo/readme/src/My%20Tool?ref=release%2Fv2');
  });

  it.each([401, 403, 429, 503])('still fails when the fallback returns HTTP %i', async (status) => {
    const fetchImpl = vi.fn()
      .mockResolvedValueOnce({ status: 404, ok: false })
      .mockResolvedValueOnce({ status, ok: false });

    await expect(fetchReadme('owner', 'repo', {
      token: 'copilot-token',
      fallbackToken: 'workflow-token',
      fetchImpl
    })).rejects.toThrow(`README request returned HTTP ${status}`);
  });

  it('accepts one valid summary and rejects duplicated sentinel blocks', () => {
    expect(parseResponse(VALID_RESPONSE, TOOL_CONTEXT)).toMatchObject({
      ok: true,
      summary: 'A focused timer that helps you stay in the flow with gentle breaks.',
      features: ['🔥 Focus sessions', '⚡ Gentle breaks', '🎯 Simple controls']
    });

    expect(parseResponse(`${VALID_RESPONSE}\n<<<SUMMARY>>>duplicate`, TOOL_CONTEXT).ok).toBe(false);
  });

  it('accepts keycap emoji as a feature prefix', () => {
    const response = VALID_RESPONSE.replace('🔥 Focus sessions', '#️⃣ Search hashtags');
    expect(parseResponse(response, TOOL_CONTEXT).ok).toBe(true);
  });

  it('uses README terms when the tool metadata is generic', () => {
    const response = VALID_RESPONSE.replace(
      'A focused timer that helps you stay in the flow with gentle breaks.',
      'Keep your windows arranged just right, even after a reboot.'
    );

    expect(parseResponse(response, {
      toolName: 'Screen-setup-saver',
      tagline: 'Tool',
      readme: 'Ever spent five minutes getting your windows just right, only to lose it all after a reboot?'
    }).ok).toBe(true);
  });
});

import { describe, expect, it } from 'vitest';
import { answerQuestion, boundedChatHistory, safeChatHref, splitSafeLinks } from '../src/lib/chatbot';

describe('scripted chatbot and safe links', () => {
  it('answers mixed project and hiring questions with project and contact links', () => {
    const reply = answerQuestion('Could I hire Peter to build something like Oja Ledger?');
    expect(reply.text).toContain('open to remote roles');
    expect(reply.text).toContain('Oja Ledger');
    expect(reply.links?.some((link) => link.href.startsWith('mailto:'))).toBe(true);
    expect(reply.links?.some((link) => link.href === '/work/oja-ledger/')).toBe(true);
  });

  it('distinguishes implemented work from interactive concepts', () => {
    const reply = answerQuestion('What has Peter built?');
    expect(reply.text).toContain('6 implemented projects');
    expect(reply.text).toContain('3 interactive concept demos');
  });

  it('keeps long AI history bounded and starts with a user turn', () => {
    const history = boundedChatHistory([
      { role: 'user', content: 'one' }, { role: 'assistant', content: 'two' },
      { role: 'user', content: 'three' }, { role: 'assistant', content: 'four' },
      { role: 'user', content: 'five' }, { role: 'assistant', content: 'six' },
      { role: 'user', content: 'seven' },
    ]);
    expect(history).toHaveLength(5);
    expect(history[0].role).toBe('user');
    expect(history.at(-1)).toEqual({ role: 'user', content: 'seven' });
  });

  it('answers a project-specific limitation question from its case data', () => {
    expect(answerQuestion('What did Peter get wrong with Travel and Stays?').text).toContain('Travel & Stays:');
  });

  it('only allows project, profile and same-origin links over HTTPS', () => {
    expect(safeChatHref('/work/oja-ledger/')).toBe('/work/oja-ledger/');
    expect(safeChatHref('https://oja-ledger.vercel.app')).toBe('https://oja-ledger.vercel.app/');
    expect(safeChatHref('javascript:alert(1)')).toBeNull();
    expect(safeChatHref('//evil.example/path')).toBeNull();
    expect(safeChatHref('https://oja-ledger.vercel.app.evil.example')).toBeNull();
    expect(safeChatHref('https://github.com/another-user/repo')).toBeNull();
    expect(safeChatHref('mailto:afolabiprosper329@gmail.com.evil')).toBeNull();
  });

  it('linkifies approved URLs without parsing model output as HTML', () => {
    expect(splitSafeLinks('See https://oja-ledger.vercel.app. <img src=x onerror=alert(1)>')).toEqual([
      { text: 'See ' },
      { text: 'https://oja-ledger.vercel.app', href: 'https://oja-ledger.vercel.app/' },
      { text: '. <img src=x onerror=alert(1)>' },
    ]);
  });
});

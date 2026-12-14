import type { DirectiveAttrs, MarkdownItWithDirectives } from '..';
// @ts-expect-error The default entry must not add directive types to markdown-it.
import type { DirectiveInlineHandler } from 'markdown-it';

const attrs: DirectiveAttrs = { id: 'demo', class: ['first', 'second'] };
// @ts-expect-error Only strings can occur in repeated attributes.
attrs.bad = ['first', 2];

declare const md: MarkdownItWithDirectives;
md.inlineDirectives.demo = ({ attrs, state }) => {
    const cls = attrs?.class;
    if (cls === undefined) return;
    const token = state.push('demo', 'span', 1);
    token.attrSet('class', Array.isArray(cls) ? cls.join(' ') : cls);
    // @ts-expect-error An attribute can contain multiple values.
    token.attrSet('class', cls);
};

md.blockDirectives.demo = ({ attrs }) => {
    if (!attrs) return;
    const id = attrs.id;
    if (typeof id === 'string') id.trim();
    // @ts-expect-error Repeated IDs must be handled explicitly.
    id.trim();
};

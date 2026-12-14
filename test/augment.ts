import plugin, { DirectiveAttrs } from '../augment';
import type {
    DirectiveInlineHandler, DirectiveInlineHandlerArgs,
    DirectiveBlockHandler, DirectiveBlockHandlerArgs, MarkdownItWithDirectives
} from 'markdown-it';

declare const md: MarkdownItWithDirectives;
md.use(plugin);
const attrs: DirectiveAttrs = { class: ['one', 'two'] };
const inline: DirectiveInlineHandler = (args: DirectiveInlineHandlerArgs) => {
    args.attrs = attrs;
};
const block: DirectiveBlockHandler = (args: DirectiveBlockHandlerArgs) => {
    args.attrs = attrs;
};
md.inlineDirectives.demo = inline;
md.blockDirectives.demo = block;

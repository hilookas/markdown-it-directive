import DefaultMarkdownIt = require('markdown-it');
import StateInline = require('markdown-it/lib/rules_inline/state_inline');
import StateBlock = require('markdown-it/lib/rules_block/state_block');

/** Single values are strings. Repeated keys preserve all values in source order. */
export type DirectiveAttrs = Record<string, string | string[]>;
export type DirectiveDests = ["link"|"string", string][];

interface InlineHandlerArgs {
    state: StateInline;
    content: string | undefined;
    dests: DirectiveDests | undefined;
    attrs: DirectiveAttrs | undefined;
    contentStart: number | undefined;
    contentEnd: number | undefined;
    directiveStart: number;
    directiveEnd: number;
}
interface BlockHandlerArgs {
    state: StateBlock;
    content?: string;
    contentTitle: string;
    inlineContent: string | undefined;
    dests: DirectiveDests | undefined;
    attrs: DirectiveAttrs | undefined;
    contentStartLine?: number;
    contentEndLine?: number;
    contentTitleStart: number;
    contentTitleEnd: number;
    inlineContentStart: number | undefined;
    inlineContentEnd: number | undefined;
    directiveStartLine: number;
    directiveEndLine: number;
}
export type DirectiveInlineHandler = (args: DirectiveInlineHandlerArgs) => boolean | void;
export type DirectiveInlineHandlerArgs = InlineHandlerArgs;
export type DirectiveBlockHandler = (args: DirectiveBlockHandlerArgs) => boolean | void;
export type DirectiveBlockHandlerArgs = BlockHandlerArgs;

export interface MarkdownItWithDirectives extends DefaultMarkdownIt {
    inlineDirectives: Record<string, DirectiveInlineHandler>;
    blockDirectives: Record<string, DirectiveBlockHandler>;
}

declare const load: DefaultMarkdownIt.PluginSimple;

export default load;

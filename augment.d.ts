import type * as Directive from './index';

export { default } from './index';
export * from './index';

// Opt in only when no other version augments markdown-it in this project.
declare module 'markdown-it' {
    export type DirectiveInlineHandler = Directive.DirectiveInlineHandler;
    export type DirectiveInlineHandlerArgs = Directive.DirectiveInlineHandlerArgs;
    export type DirectiveBlockHandler = Directive.DirectiveBlockHandler;
    export type DirectiveBlockHandlerArgs = Directive.DirectiveBlockHandlerArgs;
    export interface MarkdownItWithDirectives extends Directive.MarkdownItWithDirectives {}
}

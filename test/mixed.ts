// Compile separately so only v2 augments markdown-it, as in a transitive dependency.
import type { DirectiveAttrs as V2Attrs } from 'markdown-it-directive-v2';
import type { DirectiveAttrs as V3Attrs } from '..';
import type { DirectiveBlockHandlerArgs } from 'markdown-it';

declare const legacy: DirectiveBlockHandlerArgs;
const oldAttrs: V2Attrs | undefined = legacy.attrs;
const newAttrs: V3Attrs = { ...oldAttrs, class: ['one', 'two'] };
// @ts-expect-error v2 expects only string values.
const incompatible: V2Attrs = newAttrs;

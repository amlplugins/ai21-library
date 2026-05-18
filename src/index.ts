/**
 * @amlplugins/ai21-library
 *
 * Thin namespaced re-export of the native ai21 SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * AI21 Library — upload, manage, and answer over document collections; foundation for Conversational RAG.
 */

import * as _sdk from "ai21";
export * from "ai21";
export { _sdk as sdk };
export default _sdk;

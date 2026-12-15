# Fastest Nested JSON Flattener to Dotted CSV

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/karmilanerila/json-flattener-v1/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/karmilanerila/json-flattener-v1/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

Entry for the make.fun bounty: flatten a JSON array of nested objects into a
dotted-column CSV table, least CPU time wins.

Approach: one `JSON.parse`, a single recursive walk that records each row as
flat (column-index, formatted-cell) pairs against a null-prototype column map,
then one native sort of the column names and a remap into output lines.
`main.ts` is a one-line shim into `main.mjs` so Node 22 skips type stripping.

Verified byte-identical on all five public examples (including the 0.8 MB
practice case) and on synthetic wide-sparse, deep-nesting, array-heavy and
quote-heavy inputs checked against an independent oracle.

More bounties at https://make.fun/?ref=h379tqrk

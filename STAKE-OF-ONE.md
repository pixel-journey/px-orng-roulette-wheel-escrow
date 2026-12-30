# A stake of 1 pays 35, not 36

A straight pays `floor(stake * 36 * 9800 / 10000)`. The `200` bps edge is inside the `9800`.

| Stake | Payout | Bank extra |
| --- | --- | --- |
| `1` | `35` | `34` |

`36 * 9800 / 10000` is `35.28`, and the floor keeps `35`. The fair `36` does not survive a 1-unit stake.

Bytes `0` through `221` are six full wheels of `37`. `37 * 6` is `222`. Byte `221` is pocket `36`. Byte `222` is rejected. The leftover `34` bytes, `222` through `255`, are the incomplete next wheel.

This file does not spin a live wheel.

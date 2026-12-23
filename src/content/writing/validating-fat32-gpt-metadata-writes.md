---
title: "Why Ignored Write Return Values Break Low-Level Storage Code"
summary: "Engineering notes from auditing FAT32 and GPT metadata writes in FlashCore and testing failure paths with a FaultInjectingBlockDevice."
category: "Linux & Systems"
date: "2026-12-23"
readTime: "4 min read"
repoUrl: "https://github.com/ashishsinghbora/Flashcore/pull/44"
tags: ["Kotlin", "FAT32", "GPT", "BlockDevice", "Fault Injection"]
---

When writing directly to a block device over USB OTG, a single rejected sector write or failed `flush()` can leave a partition table or FAT header half-written. If the caller ignores the `Boolean` return value of `device.write()`, higher layers continue executing and eventually report success on corrupted media.

## What the audit uncovered in FlashCore

While reviewing [FlashCore](https://github.com/ashishsinghbora/Flashcore) issue `#12`, several metadata paths were discarding return values:

- `Fat32Writer.formatVolume()` ignored write results for the VBR, backup VBR, FSInfo, backup FSInfo, root directory, and `flush()`, then returned `true` unconditionally.
- `Fat32Table.loadSector()` filled its sector buffer with zeros when `device.read()` returned `false`. On a subsequent dirty flush, zeros would overwrite real FAT entries.
- `WindowsUefiStrategy` checked the protective MBR write result, but did not check Primary or Backup GPT header/table writes or `formatVolume()`.
- `VentoyInstaller` did not inspect the return value of `dataWriter.formatVolume("Ventoy")`.

## The fix

Every `device.read()`, `device.write()`, and `device.flush()` on metadata structures now checks its return value and aborts immediately:

```kotlin
if (!device.write(fat1Lba, 1, sectorBuffer)) {
    throw IOException("Failed to write FAT1 sector at LBA $fat1Lba")
}
if (!device.write(fat2Lba, 1, sectorBuffer)) {
    throw IOException("Failed to write FAT2 sector at LBA $fat2Lba")
}
if (!device.flush()) {
    throw IOException("Failed to flush FAT sectors at FAT1 LBA $fat1Lba / FAT2 LBA $fat2Lba")
}
isDirty = false
```

Because `isDirty` is cleared only after both FAT mirrors and `flush()` succeed, callers never lose track of uncommitted state.

## Testing without risking physical drives

FlashCore already includes `FaultInjectingBlockDevice`, which wraps an in-memory block device. Three targeted tests now exercise:

1. Rejected VBR write (`shortWriteAt(0L, maxBlocks = 0, throws = false)`).
2. Rejected FAT1 sector write.
3. Flush returning `false` (`failOnFlush = true; flushThrows = false`).

In all three cases, `formatVolume()` now returns `false` rather than silently succeeding.

## Caveat

Software fault injection catches logic bugs and swallowed errors, not physical USB controller quirks or sudden power loss. Real-device testing on physical USB drives remains pending in FlashCore.

## How much storage will my NAS have?

Enter the number of active drives and the capacity printed on each one. For example, four 8 TB drives provide **32 TB** of raw space. RAID 5 leaves **24 TB** usable (about **21.83 TiB**) and tolerates one drive failure. RAID 6 and RAID 10 both leave **16 TB**, but of these two layouts only RAID 6 tolerates any two drive failures.

## How RAID levels use capacity

For **N** equal drives of size **S**, storage efficiency is usable capacity divided by the raw total **N × S**.

- **RAID 0** stripes data across drives. All **N × S** is usable, but losing one drive can destroy the array.
- **RAID 1** stores the same data on every drive. This calculator assumes one multiway mirror, so you get **S** and can lose up to **N − 1** drives. Some controllers only support two-drive mirrors.
- **RAID 5** uses distributed parity equivalent to one drive, leaving **(N − 1) × S**. **RAID 6** uses double parity, leaving **(N − 2) × S**.
- **RAID 10** stripes data across mirrored pairs, leaving **N × S ÷ 2**. Losing both drives in one pair can destroy the array.

## Why does my system show less space?

Drive makers count **1 TB** as a trillion bytes. A **TiB** contains **1,099,511,627,776 bytes**. The same space therefore has a smaller number in TiB. Filesystem metadata, system partitions and snapshots can reduce available space further.

Check your device’s supported layouts before buying drives. Mixed drive sizes and vendor-specific hybrid arrays can give different results. RAID cannot replace a separate backup against deletion or ransomware. Use the [transfer time calculator](/tools/download-time-calculator/) to estimate how long a network backup might take.

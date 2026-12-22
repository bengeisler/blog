---
title: A Specimen of the Typography
date: 2026-12-22
draft: true
intro: >
  This draft exercises every element the theme styles. It is visible in the
  local preview, never on the published site. Delete it whenever you like.
---

Body text is set in Charter, which Matthew Carter designed in 1987 to stay legible on the coarse printers of the time. Links look [like this](https://matklad.github.io/), emphasis looks *like this*, and strong text looks **like this**. Inline code such as `cargo build` sits quietly in the line.[^1] Click on a footnote to open it below its paragraph, and anywhere else to close it.[^2]

[^1]: Footnotes are collected at the end, as they should be.
[^2]: The idea is from Martin Fowler's [Using Footnotes](https://martinfowler.com/articles/2024-footnote-rendering.html). In print and in the feed, the notes at the end remain.
[^3]: This one opens inside its list item.

## Code

Highlighting uses few colours: keywords, strings, numbers and comments stand out, the rest stays plain. A file name above the block is optional.

```rust {file="src/search.rs"}
// Returns the index of the first element that is not less than `x`, or `xs.len()` if there is none.
fn lower_bound(xs: &[i32], x: i32) -> usize {
    let (mut lo, mut hi) = (0, xs.len());
    while lo < hi {
        let mid = lo + (hi - lo) / 2;
        if xs[mid] < x { lo = mid + 1 } else { hi = mid }
    }
    lo
}
```

The same search in Python, without a file name:

```python
from bisect import bisect_left

primes = [2, 3, 5, 7, 11, 13]
i = bisect_left(primes, 7)
found = i < len(primes) and primes[i] == 7
print(f"7 is at index {i}" if found else "not found")
```

A picture can have a subtitle.

![Three rows of the same eight sorted numbers. The range still searched shrinks from all eight to the first four, then to one.](search.svg#invert "Searching for 7 among eight numbers. Each step compares the shaded element and drops the part that cannot hold the answer.")

## Structure

> A quotation is indented on both sides and needs no further decoration.

1. Ordered lists
2. have numbers

- Unordered lists
- do not, but may have footnotes[^3]

### Tables

| Algorithm     | Average    | Worst case |
|---------------|-----------:|-----------:|
| Quicksort     | O(n log n) | O(n²)      |
| Merge sort    | O(n log n) | O(n log n) |
| Insertion sort| O(n²)      | O(n²)      |

***

A horizontal rule, above, separates loosely related thoughts.

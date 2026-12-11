# LeetCode JavaScript

This repo is where I keep my LeetCode solutions. Each problem I finish gets its own folder so I can find it later by problem number.

Most solutions are JavaScript. A few are TypeScript.

## How a problem is stored

Every LeetCode problem lives in a folder named with the 4-digit problem number, an underscore, and the official title in camelCase:

```text
0001_twoSum/twoSum.js
0015_threeSum/threeSum.js
0463_islandPerimeter/islandPerimeter.js
1046_lastStoneWeight/lastStoneWeight.js
```

The number is padded to 4 digits so the folders sort in problem order. `0001` comes before `0011`, which comes before `0100`.

The file inside the folder uses the same camelCase title as the folder. When I try more than one approach, the extra file keeps that title and adds a short suffix:

```text
0125_validPalindrome/validPalindrome-pointer.js
0125_validPalindrome/validPalindrome-str.js
```

## Adding a new solution

1. Look up the LeetCode problem number and title.
2. Create a folder: `NNNN_camelCaseTitle`.
3. Add `camelCaseTitle.js` inside it and write the solution there.

For example, problem 206, Reverse Linked List:

```text
0206_reverseLinkedList/reverseLinkedList.js
```

## Other practice

Some folders are not single LeetCode problems. They hold notes and exercises from other courses, using that course's own layout:

- `NeetCode` repeats some problems, grouped by topic. Those copies use the same `NNNN_camelCaseTitle` name.
- `algorithms` holds pattern practice such as sorts and grid traversals.
- `structy`, `Algoexpert`, `FreeCodeCamp`, `CTCI_Chapter_10`, and the other course folders are separate from the numbered LeetCode list.

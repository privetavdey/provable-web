# Stagger Component Improvements

## Summary of Changes

The stagger component has been fixed to properly calculate and stagger elements on the same horizontal line from left to right.

## Key Improvements

### 1. Fixed Grouping Algorithm (StaggerContext.tsx)

**Previous Issue:** The grouping logic compared consecutive elements' Y positions, which could incorrectly group elements that weren't actually on the same horizontal line.

**Fix:**

- Now compares each element's Y position with the **first element** in the group
- Uses `Math.abs()` to properly detect elements within threshold distance
- Elements are initially sorted by Y position, then by X position for consistent ordering

```typescript
// Before:
if (currentElement.y - lastElementInGroup.y <= groupThreshold) {
  currentGroup.push(currentElement);
}

// After:
if (Math.abs(currentElement.y - firstElementInGroup.y) <= groupThreshold) {
  currentGroup.push(currentElement);
}
```

### 2. Updated Default Threshold

**Previous:** 500px (too large for detecting elements on the same horizontal line)
**New:** 50px (appropriate for elements on the same horizontal line)

The new default better detects elements in a grid or row layout. Users can still increase it to 200-500px for grouping multiple rows.

### 3. Improved Sorting

Added initial sorting by both Y and X positions to ensure consistent left-to-right staggering:

```typescript
elements.sort((a, b) => {
  const yDiff = a.y - b.y;
  if (Math.abs(yDiff) < 1) {
    // If Y positions are essentially the same, sort by X
    return a.x - b.x;
  }
  return yDiff;
});
```

### 4. Added StaggerProvider to Layout

The `StaggerProvider` was not included in the app, so stagger animations wouldn't work. It's now properly wrapped around the entire app in `layout.tsx`.

### 5. Updated Documentation

- Updated STAGGER_ANIMATIONS.md with better examples and explanations
- Clarified that grouping is based on distance from the **first element** in each group
- Added guidance on choosing appropriate threshold values:
  - 20-50px for elements on the same horizontal line
  - 200-500px for grouping multiple rows

### 6. Improved Demo Component

Updated `StaggerDemo.tsx` with:

- More descriptive labels explaining the stagger behavior
- Actual delay calculations shown (base delay + stagger delay)
- Better threshold values (50px instead of 500px)
- Increased stagger amount to 0.15s for more visible effect

## How It Works Now

1. **Position Detection**: Elements measure their X and Y positions when they mount
2. **Grouping**: Elements are grouped if their Y position is within the threshold of the **first element** in the group
3. **Sorting**: Within each group, elements are sorted by X position (left to right)
4. **Stagger Calculation**: Each element gets a stagger delay based on its index within its group: `index * staggerAmount`

## Example Usage

```tsx
// Elements in a horizontal row (like cards in a grid)
const { ref } = useAnimateAlpha({
  stagger: {
    enabled: true,
    groupThreshold: 50, // Elements within 50px vertically are grouped
    staggerAmount: 0.15, // 0.15s delay between each element
  },
  animation: {
    delay: 0.2, // Base delay for all animations
  },
});
```

For 3 cards in a row:

- Left card: 0.2s (base delay)
- Center card: 0.35s (0.2 + 0.15)
- Right card: 0.5s (0.2 + 0.30)

## Testing

To test the improvements:

1. Run the app and navigate to the stagger demo page
2. Observe elements animating from left to right
3. Try resizing the browser to see elements regroup and restagger
4. Elements in the same row should animate in sequence from left to right

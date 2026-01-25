# Position-Based Animation Staggering

This feature allows you to automatically stagger animations based on their positions on the page. Elements that are within a specified vertical distance (default 50px) of each other will be grouped together, and within each group, elements will be staggered based on their horizontal (X) position from left to right. This is perfect for animating cards in a grid, navigation items, or any elements arranged horizontally.

## How It Works

1. **Position Detection**: When components mount, both their vertical and horizontal positions are measured
2. **Vertical Grouping**: Elements within the threshold distance vertically (measured from the first element in each group) are grouped together
3. **Horizontal Staggering**: Within each group, elements are sorted by their horizontal (X) position from left to right
4. **Delay Calculation**: The stagger delay is calculated as `horizontalIndex * staggerAmount` where horizontalIndex is based on the element's X position within its group

## Setup

### 1. Wrap your app with StaggerProvider

```tsx
import { StaggerProvider } from "@/lib/animation";

function App() {
  return <StaggerProvider>{/* Your app content */}</StaggerProvider>;
}
```

### 2. Use stagger options in your animations

```tsx
import { useAnimateAlpha } from "@/lib/animation";

function MyComponent() {
  const { ref } = useAnimateAlpha({
    stagger: {
      enabled: true,
      groupThreshold: 50, // Group elements within 50px vertically (same horizontal line)
      staggerAmount: 0.1, // 0.1s delay between each element from left to right
    },
    animation: {
      delay: 0.2, // Base delay, stagger will be added on top
    },
  });

  return <div ref={ref}>Animated content</div>;
}
```

## Configuration Options

### Stagger Options

- `enabled`: boolean - Enable/disable staggering (default: false)
- `groupThreshold`: number - Vertical distance in pixels to group elements. Elements within this Y distance from the first element in a group are grouped together (default: 50). Use smaller values (20-50px) for elements on the same horizontal line, or larger values (200-500px) for grouping multiple rows
- `staggerAmount`: number - Delay in seconds between each element in a group, based on horizontal (X) position from left to right (default: 0.1)

### Animation Options

All existing animation options work as before. The stagger delay is **added** to your base delay:

```tsx
const { ref } = useAnimateAlpha({
  stagger: {
    enabled: true,
    staggerAmount: 0.15,
  },
  animation: {
    delay: 0.3, // Base delay
    // If this element is 2nd in its group:
    // Total delay = 0.3 + (1 * 0.15) = 0.45s
  },
});
```

## Supported Animation Hooks

All animation hooks support the stagger feature:

- `useAnimateAlpha`
- `useAnimateColorText`
- `useAnimateSlide`

## Example Usage

### Basic Vertical Staggering

```tsx
import { useAnimateAlpha, useAnimateSlide } from "@/lib/animation";

function ContentSection() {
  // Three elements that will be grouped together
  const { ref: headingRef } = useAnimateAlpha({
    stagger: { enabled: true, staggerAmount: 0.1 },
    animation: { delay: 0.2 },
  });

  const { ref: textRef } = useAnimateAlpha({
    stagger: { enabled: true, staggerAmount: 0.1 },
    animation: { delay: 0.2 },
  });

  const { ref: buttonRef } = useAnimateSlide({
    stagger: { enabled: true, staggerAmount: 0.1 },
    animation: { delay: 0.2, direction: "up" },
  });

  return (
    <section>
      <h1 ref={headingRef}>Heading</h1>
      <p ref={textRef}>Description text</p>
      <button ref={buttonRef}>Click me</button>
    </section>
  );
}
```

### Horizontal Row Staggering

```tsx
import { useAnimateAlpha } from "@/lib/animation";

function RowSection() {
  // Elements in the same row will stagger from left to right
  const { ref: leftRef } = useAnimateAlpha({
    stagger: { enabled: true, staggerAmount: 0.1 },
    animation: { delay: 0.2 },
  });

  const { ref: centerRef } = useAnimateAlpha({
    stagger: { enabled: true, staggerAmount: 0.1 },
    animation: { delay: 0.2 },
  });

  const { ref: rightRef } = useAnimateAlpha({
    stagger: { enabled: true, staggerAmount: 0.1 },
    animation: { delay: 0.2 },
  });

  return (
    <div className="grid grid-cols-3 gap-4">
      <div ref={leftRef}>Left item (delay: 0.1s)</div>
      <div ref={centerRef}>Center item (delay: 0.2s)</div>
      <div ref={rightRef}>Right item (delay: 0.3s)</div>
    </div>
  );
}
```

## Advanced Usage

### Different stagger amounts for different sections

```tsx
// Fast stagger for elements on the same horizontal line (like cards in a row)
const { ref: fastRef } = useAnimateAlpha({
  stagger: {
    enabled: true,
    groupThreshold: 30, // Very tight grouping for same-line elements
    staggerAmount: 0.05, // Quick succession
  },
});

// Slower stagger for multiple rows/sections
const { ref: slowRef } = useAnimateAlpha({
  stagger: {
    enabled: true,
    groupThreshold: 300, // Larger threshold to group multiple rows
    staggerAmount: 0.2, // More noticeable delays
  },
});
```

### Conditional staggering

```tsx
const shouldStagger = isMobile ? false : true;

const { ref } = useAnimateAlpha({
  stagger: {
    enabled: shouldStagger,
    groupThreshold: 500,
    staggerAmount: 0.1,
  },
});
```

## Performance Notes

- Position measurements happen on mount and during scroll/resize
- Groups are recalculated when new elements are added
- Elements are automatically cleaned up when unmounted
- Uses passive event listeners for optimal performance

## Troubleshooting

### Animations not staggering

1. Make sure `StaggerProvider` wraps your app
2. Check that `stagger.enabled` is set to `true`
3. Verify elements are within the `groupThreshold` distance vertically from the first element in their group
4. For elements on the same horizontal line, ensure `groupThreshold` is appropriate (usually 20-50px)
5. Check browser console for any errors

### Timing issues

- The stagger delay is added to your base animation delay
- Use browser dev tools to inspect the actual animation timing
- Consider reducing `staggerAmount` for faster sequences

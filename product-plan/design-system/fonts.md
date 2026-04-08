# Fonts

Dibs uses three Google Fonts:

- **Heading:** Space Grotesk — used for the logo, case titles, and screen headers
- **Body:** Inter — used for UI text, labels, and body copy
- **Mono:** JetBrains Mono — used for timestamps, IDs, and technical content

## Google Fonts Import

Add to your `index.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

## CSS Variables

```css
:root {
  --font-heading: 'Space Grotesk', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;
}

body {
  font-family: var(--font-body);
}
```

## Usage in Components

Many components apply Space Grotesk inline for headings:

```tsx
<h1 style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
  Title
</h1>
```

Body text uses the default font-family inherited from `<body>`.

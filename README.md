# Liquid Glass CSS

A small React + Tailwind CSS experiment featuring a reusable liquid-glass button. The demo includes default and prominent variants plus an inspector for viewing and editing each visual layer.

## Features

- Reusable `LiquidButton` component with native button props
- Default and prominent visual variants
- Configurable glass layers, icon, label, and click handler
- 3px backdrop blur, multi-layer blend modes, and press-scale interaction
- Lightweight Vite demo with no generated Figma or unused UI source files

## Getting started

Requires Node.js 20+ and pnpm 9+.

```bash
git clone https://github.com/hieutran0413/Liquid-Glass-Button.git
cd Liquid-Glass-Button
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

```bash
pnpm dev       # Start the development server
pnpm build     # Build the production demo
pnpm preview   # Serve the production build locally
```

## Use the component

`src/app/components/LiquidButton.tsx` is the self-contained component source. Copy it into a React project already configured with Tailwind CSS, then import it:

```tsx
import { LiquidButton } from "./components/LiquidButton";

export function ContactButton() {
  return (
    <LiquidButton prominent onClick={() => console.log("Contact clicked")}>
      Get in touch
    </LiquidButton>
  );
}
```

The component accepts standard `button` attributes, so `type`, `disabled`, `aria-*`, `onClick`, and `className` work as expected.

```tsx
<LiquidButton
  aria-label="Open contact form"
  leadingIcon={<span aria-hidden>✦</span>}
>
  Contact us
</LiquidButton>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `prominent` | `boolean` | `false` | Uses the red prominent material and white content. |
| `layers` | `LiquidLayer[]` | Variant preset | Overrides the material layer stack. |
| `leadingIcon` | `ReactNode` | Message icon | Replaces the leading icon. |
| `children` | `ReactNode` | `Get in touch` | Button label/content. |
| `className` | `string` | — | Adds Tailwind classes to the button. |
| `...buttonProps` | `ButtonHTMLAttributes<HTMLButtonElement>` | — | Native button props. |

`LiquidGlass`, `defaultLayers`, and `prominentLayers` are also exported for custom previews and material experiments.

## Custom layers

Each `LiquidLayer` describes one absolute layer in the stack. Use the presets as a starting point and pass a modified array through `layers`.

```tsx
import { LiquidButton, defaultLayers } from "./components/LiquidButton";

const customLayers = defaultLayers.map((layer) =>
  layer.id === "layer0"
    ? { ...layer, background: "linear-gradient(0deg, rgba(0, 0, 0, .16), rgba(0, 0, 0, .16)), #E7F4FF" }
    : layer,
);

<LiquidButton layers={customLayers}>Subscribe</LiquidButton>;
```

## Project structure

```text
src/
├── app/
│   ├── App.tsx                     # Demo and material inspector
│   └── components/LiquidButton.tsx # Reusable component and layer presets
├── main.tsx
└── styles/                         # Tailwind and font imports
```

## Browser support

The glass effect relies on `backdrop-filter` and blend modes. Modern Chrome, Edge, Safari, and Firefox support the core effect; appearance can vary slightly between rendering engines.

## Contributing

Issues and pull requests are welcome. Please run `pnpm build` before opening a pull request.

## License

[MIT](LICENSE)

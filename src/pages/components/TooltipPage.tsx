import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Tooltip } from "@/components/Tooltip/Tooltip";
import { Info } from "lucide-react";

const TooltipPage = () => {
  const usageCode = `import { Tooltip } from "@/components/Tooltip/Tooltip";

<Tooltip content="Save your changes">
  <button type="button">Save</button>
</Tooltip>

<Tooltip content="Additional information" side="right">
  <span>Hover or focus me</span>
</Tooltip>

<Tooltip content="This tooltip appears on the left" side="left">
  <button type="button">Left placement</button>
</Tooltip>

<Tooltip content="More details about this component">
  <button type="button" aria-label="More details">Info</button>
</Tooltip>

<Tooltip
  side="bottom"
  content={
    <span>
      <strong>Keyboard shortcut</strong>
      <span>Press Enter to continue</span>
    </span>
  }
>
  <button type="button">Rich content</button>
</Tooltip>`;

  const propsData = [
    {
      prop: "content",
      type: "ReactNode",
      default: "-",
      description: "Content displayed inside the tooltip",
    },
    {
      prop: "side",
      type: '"top" | "right" | "bottom" | "left"',
      default: '"top"',
      description: "The side where the tooltip appears",
    },
    {
      prop: "children",
      type: "ReactNode",
      default: "-",
      description: "The element that triggers the tooltip",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-12 p-4 sm:p-6">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Tooltip</h1>
        <p className="text-lg text-(--muted-text-color)">
          Provides helpful context when users hover over or focus an element.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={usageCode}>
          <div className="flex flex-wrap items-center justify-center gap-8">
            <Tooltip content="Save your changes">
              <button
                type="button"
                className="rounded-md bg-(--primary-color) px-4 py-2 text-sm font-medium text-white"
              >
                Save
              </button>
            </Tooltip>
            <Tooltip content="Additional information" side="right">
              <button
                type="button"
                className="rounded-md border border-(--border-color) bg-(--card-bg) px-4 py-2 text-sm font-medium text-(--text-color)"
              >
                Hover or focus me
              </button>
            </Tooltip>
            <Tooltip content="Delete item" side="bottom">
              <button
                type="button"
                className="rounded-md border border-(--border-color) px-4 py-2 text-sm font-medium text-(--muted-text-color)"
              >
                Delete
              </button>
            </Tooltip>
            <Tooltip content="This tooltip appears on the left" side="left">
              <button
                type="button"
                className="rounded-md border border-(--border-color) bg-(--card-bg) px-4 py-2 text-sm font-medium text-(--text-color)"
              >
                Left placement
              </button>
            </Tooltip>
            <Tooltip content="More details about this component">
              <button
                type="button"
                aria-label="More details"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-(--border-color) text-(--muted-text-color) transition-colors hover:text-(--primary-color)"
              >
                <Info size={17} />
              </button>
            </Tooltip>
            <Tooltip
              side="bottom"
              content={
                <span className="flex flex-col gap-0.5">
                  <strong>Keyboard shortcut</strong>
                  <span className="font-normal text-(--muted-text-color)">
                    Press Enter to continue
                  </span>
                </span>
              }
            >
              <button
                type="button"
                className="rounded-md border border-(--border-color) bg-(--card-bg) px-4 py-2 text-sm font-medium text-(--text-color)"
              >
                Rich content
              </button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default TooltipPage;

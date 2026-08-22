import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const LayoutPage = () => {
  const centeredCode = `<div className="mx-auto max-w-4xl px-6 py-10">
  <h1>Page content</h1>
  <p>Centered content with a readable maximum width.</p>
</div>`;

  const sidebarCode = `<div className="grid min-h-64 md:grid-cols-[12rem_1fr]">
  <aside className="border-b p-4 md:border-b-0 md:border-r">
    Sidebar
  </aside>
  <main className="p-4">Main content</main>
</div>`;

  const dashboardCode = `<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
  <MetricCard />
  <MetricCard />
  <MetricCard />
  <MetricCard />
</div>`;

  const splitCode = `<div className="grid items-center gap-8 lg:grid-cols-2">
  <section>Primary content</section>
  <aside>Supporting content</aside>
</div>`;

  const propsData = [
    {
      prop: "max-w-*",
      type: "Tailwind max-width utility",
      default: "-",
      description: "Controls readable content width across large screens",
    },
    {
      prop: "grid-cols-*",
      type: "Tailwind grid utility",
      default: "-",
      description: "Defines responsive columns for structured layouts",
    },
    {
      prop: "gap-*",
      type: "Tailwind spacing utility",
      default: "-",
      description: "Controls consistent space between layout items",
    },
    {
      prop: "p-* / px-* / py-*",
      type: "Tailwind spacing utility",
      default: "-",
      description: "Adds responsive inner spacing to layout regions",
    },
  ];

  const metricCards = [
    { label: "Active users", value: "12,480", change: "+12.5%" },
    { label: "Conversion", value: "8.42%", change: "+4.2%" },
    { label: "Revenue", value: "$48.2k", change: "+18.1%" },
    { label: "Open tasks", value: "36", change: "-6.4%" },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-12 p-4 sm:p-6">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Layout</h1>
        <p className="text-lg text-(--muted-text-color)">
          Practical responsive patterns for pages, dashboards, and content areas.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Centered content</h2>
        <ComponentDemo code={centeredCode}>
          <div className="w-full rounded-lg border border-(--border-color) bg-(--card-bg) px-6 py-8">
            <div className="mx-auto max-w-md space-y-2 text-center">
              <p className="text-sm font-medium text-(--primary-color)">Readable width</p>
              <h3 className="text-xl font-semibold">A calm content area</h3>
              <p className="text-sm text-(--muted-text-color)">
                Keep long-form content comfortable to scan on wide screens.
              </p>
            </div>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Responsive sidebar</h2>
        <ComponentDemo code={sidebarCode}>
          <div className="grid min-h-64 w-full overflow-hidden rounded-lg border border-(--border-color) bg-(--card-bg) md:grid-cols-[12rem_1fr]">
            <aside className="border-b border-(--border-color) p-4 md:border-b-0 md:border-r">
              <p className="text-sm font-semibold">Workspace</p>
              <p className="mt-1 text-xs text-(--muted-text-color)">Navigation area</p>
            </aside>
            <main className="space-y-2 p-5">
              <p className="text-sm font-medium text-(--primary-color)">Overview</p>
              <h3 className="text-xl font-semibold">Main content</h3>
              <p className="text-sm text-(--muted-text-color)">
                The sidebar stacks above this content on smaller screens.
              </p>
            </main>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Dashboard grid</h2>
        <ComponentDemo code={dashboardCode}>
          <div className="grid w-full gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {metricCards.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-(--border-color) bg-(--card-bg) p-4"
              >
                <p className="text-xs text-(--muted-text-color)">{metric.label}</p>
                <p className="mt-2 text-2xl font-semibold">{metric.value}</p>
                <p className="mt-2 text-xs text-(--primary-color)">{metric.change} this month</p>
              </div>
            ))}
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Split content</h2>
        <ComponentDemo code={splitCode}>
          <div className="grid w-full items-center gap-6 rounded-lg border border-(--border-color) bg-(--card-bg) p-6 lg:grid-cols-2">
            <section className="space-y-2">
              <p className="text-sm font-medium text-(--primary-color)">Primary area</p>
              <h3 className="text-2xl font-semibold">Content with room to breathe</h3>
              <p className="text-sm text-(--muted-text-color)">
                Split layouts balance a primary task with supporting context.
              </p>
            </section>
            <aside className="rounded-md border border-(--border-color) bg-(--bg-color) p-5">
              <p className="text-sm font-medium">Supporting panel</p>
              <p className="mt-2 text-sm text-(--muted-text-color)">
                This column moves below the primary area on smaller screens.
              </p>
            </aside>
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

export default LayoutPage;

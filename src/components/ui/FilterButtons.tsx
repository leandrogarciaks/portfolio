interface FilterOption<T extends string> {
  id: T;
  label: string;
}

interface FilterButtonsProps<T extends string> {
  filters: readonly (T | FilterOption<T>)[];
  activeFilter: T;
  images?: Record<string, string>;
  onChange: (filter: T) => void;
  count?: number;
  countFilterId?: T;
  ariaLabel?: string;
  iconClassName?: string;
}

export const FilterButtons = <T extends string>({
  filters,
  activeFilter,
  onChange,
  images,
  count,
  countFilterId,
  ariaLabel,
  iconClassName = "size-8",
}: FilterButtonsProps<T>) => {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="proyect-filter flex flex-wrap gap-2 py-3.75"
    >
      {filters.map((filter) => {
        const id = typeof filter === "string" ? filter : filter.id;
        const label = typeof filter === "string" ? filter : filter.label;
        const image = images?.[id];

        return (
          <button
            key={id}
            type="button"
            aria-pressed={activeFilter === id}
            onClick={() => onChange(id)}
            className={`${
              activeFilter === id
                ? "bg-charcoal text-dark-text"
                : "hover:border-lime/80 hover:bg-lime/30"
            } border-border flex cursor-pointer items-center gap-2 rounded-sm border px-3 py-0.5 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus`}
          >
            {count !== undefined && id === countFilterId && (
              <span className="rounded-full border px-1 py-0.5 text-xs">
                {count}
              </span>
            )}

            {image && (
              <span
                aria-hidden="true"
                className={`${iconClassName} bg-current ${
                  activeFilter === id ? "text-dark-text" : "text-charcoal"
                }`}
                style={{
                  maskImage: `url("${image}")`,
                  maskRepeat: "no-repeat",
                  maskPosition: "center",
                  maskSize: "contain",
                  WebkitMaskImage: `url("${image}")`,
                  WebkitMaskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                  WebkitMaskSize: "contain",
                }}
              />
            )}

            <span className="w-full">{label}</span>
          </button>
        );
      })}
    </div>
  );
};

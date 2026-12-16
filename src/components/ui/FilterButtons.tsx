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
}

export const FilterButtons = <T extends string>({
  filters,
  activeFilter,
  onChange,
  images,
  count,
}: FilterButtonsProps<T>) => {
  return (
    <div className="proyect-filter flex flex-wrap gap-2 py-3.75">
      {filters.map((filter) => {
        console.log({ filters });
        const id = typeof filter === "string" ? filter : filter.id;
        const label = typeof filter === "string" ? filter : filter.label;
        const image = images?.[id];

        return (
          <button
            key={id}
            onClick={() => onChange(id as T)}
            className={`${
              activeFilter === id
                ? "bg-charcoal text-dark-text hover:bg-charcoal hover:text-dark-text border"
                : "hover:border-lime/80 hover:bg-lime/30"
            } border-border flex cursor-pointer items-center gap-2 rounded-sm border px-3 py-0.5 transition-all duration-300 hover:border`}
          >
            {filter === "Todos" && (
              <span className="rounded-full border px-1 py-0.5 text-xs">
                {count}
              </span>
            )}

            {image && (
              <span
                className={`size-8 bg-current ${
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

            <p className="w-full">{label}</p>
          </button>
        );
      })}
    </div>
  );
};

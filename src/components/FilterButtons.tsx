import type { Filter } from "../types/Filter";

type FilterButtonsProps = {
    filter: Filter;
    setFilter: (filter: Filter) => void;
};

const filters: {value: Filter, label: string}[] = [
    {value: "all", label: "すべて"},
    {value: "active", label: "未完了"},
    {value: "completed", label: "完了"}
];

const FilterButtons = ({filter, setFilter}: FilterButtonsProps) => {
    return (
        <>
            {filters.map((item) => (
                <button
                    key={item.value}
                    className={
                        filter === item.value ? "filter-button active" : "filter-button"
                    }
                    onClick={() => setFilter(item.value)}
                >
                    {item.label}
                </button>
            ))}

        </>
    );
};

export default FilterButtons;
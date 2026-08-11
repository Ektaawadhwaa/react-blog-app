import { forwardRef, useId } from "react"

function Select({ options, label, className = "", ...props }, ref) {
    const id = useId()
    return (
        <div className="w-full">
            {label && (
                <label
                    className="block mb-1.5 pl-0.5 text-sm font-medium text-ink-soft"
                    htmlFor={id}
                >
                    {label}
                </label>
            )}
            <select
                id={id}
                ref={ref}
              className={`
    px-3
    py-2.5
    rounded-lg
    bg-white
    text-ink
    outline-none
    border
    border-hairline
    w-full
    transition-all
    duration-200
    focus:border-pine
    focus:ring-2
    focus:ring-pine/10
    ${className}
`}
                {...props}
            >
                {options?.map((option) => (
                    <option key={option} value={option}>
                        {option.charAt(0).toUpperCase() + option.slice(1)}
                    </option>
                ))}
            </select>
        </div>
    )
}

export default forwardRef(Select)

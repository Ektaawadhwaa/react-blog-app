import { forwardRef, useId } from "react"

const Input = forwardRef(function Input({
    label,
    type = "text",
    className = "",
    error = "",
    ...props
}, ref) {
    const id = useId()
    return (
        <div className='w-full'>
            {label && (
                <label
                    className='block mb-1.5 pl-0.5 text-sm font-medium text-ink-soft'
                    htmlFor={id}
                >
                    {label}
                </label>
            )}
            <input
                type={type}
                className={`px-3.5 py-2.5 rounded-lg bg-white text-ink placeholder:text-ink-faint outline-none
                    border ${error ? 'border-danger/60' : 'border border-hairline'}
                    focus:border-pine focus:ring-4 focus:ring-pine/10
                    transition-all duration-200 w-full ${className}`}
                ref={ref}
                {...props}
                id={id}
            />
            {error && (
                <p className="mt-1.5 pl-0.5 text-xs text-danger">{error}</p>
            )}
        </div>
    )
})

export default Input

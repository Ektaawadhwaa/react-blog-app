function Logo({ width = '40px', className = '' }) {
    return (
        <svg
            width={width}
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            role="img"
            aria-label="Site logo"
        >
            <rect x="1" y="1" width="38" height="38" rx="10" fill="#24463C" />
            <path
                d="M24.5 11L15.5 29"
                stroke="#FAFAF7"
                strokeWidth="2.75"
                strokeLinecap="round"
            />
            <circle cx="12.5" cy="27.5" r="2" fill="#B5732A" />
        </svg>
    )
}
export default Logo

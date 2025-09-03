import React from 'react'

const Button = ({ text, className, fun }) => {
    return (
        <button
            onClick={fun}
            className={`capitalize cursor-pointer px-4 py-2 border rounded-sm ${className && className}`}
        >
            {text}
        </button>
    )
}

export default Button
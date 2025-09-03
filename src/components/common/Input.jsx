import React from 'react'

const Input = ({ type, onChange, value }) => {
    return (
        <input
            type={type}
            onChange={onChange}
            value={value}
            className='bordercapitalize cursor-pointer px-4 py-2 border rounded-sm w-full'
        />
    )
}

export default Input
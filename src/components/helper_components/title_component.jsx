import React from 'react'

export default function TitleComponent({ title }) {
    return (
        <h2 className="text-3xl font-semibold text-white md:text-4xl">
            {title}
        </h2>
    );
}

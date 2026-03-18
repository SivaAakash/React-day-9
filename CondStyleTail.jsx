import React from "react";

function CondStyleTail() {
    let isActive=true;
    return (
        <button className={`${isActive ? "bg-green-500": "bg-gray-400"}`}></button>
    )
}

export default CondStyleTail;


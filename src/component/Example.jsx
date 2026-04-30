import { Dropdown } from "bootstrap";
import React from "react";


export default function Numbers() {

    return (
        <>
            {/* <div style={{ display: "flex", gap: "10px" }}>
                <div style={{flex: 1,background: "lightgreen", padding: "20px" }}>1</div>
                <div style={{ flex: 1, background: "lightblue", padding: "20px" }}>2</div>
                <div style={{ flex: 1, background: "lightblue", padding: "20px" }}>3</div>
            </div> */}


            {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-white shadow p-4 rounded">Card 1</div>
                <div className="bg-white shadow p-4 rounded">Card 2</div>
                <div className="bg-white shadow p-4 rounded">Card 3</div>
            </div> */}


<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-3 gap-4 flex-1 ">
    <div>
        <h1  className="Card shadow p-4 mr-3 ml-3">Card</h1>
        <h1  className="Card shadow p-4 mr-3 ml-3">Card</h1>
        <h1  className="Card shadow p-4 mr-3 ml-3">Card</h1>
    </div>
</div>
           
        </>
    )
}
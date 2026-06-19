import "./Sidebar.css";
import { useState } from "react";

function Sidebar(){
    const [active, setActive] = useState(null);
    const contacts = ["Monish", "Max", "Mary", "Morey"];

    return(
        <div className="sidebar">
            <h1>My chat</h1>
            {contacts.map((name) => (
                <div
                    key={name}
                    className={`sidebar-item ${active === name ? 'active' : ''}`}
                    onClick={() => setActive(name)}
                >
                    {name}
                </div>
            ))}
        </div>
    )
}
export default Sidebar
import { useState } from "react";

const User = ({name}) =>{
    const [count] = useState(0);
    return (
        <div className="user-card">
            <h1>Count: {count}</h1>
        <h1>Name: {name}</h1>
        <h2>Location : Delhi</h2>
        <h3>Contact: @brijesh834</h3>
        </div>
    );
}
export default User;
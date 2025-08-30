import { useRouteError } from "react-router-dom";
const Error = ()=>{
    const err = useRouteError();
    console.error(err);
    return (
        <div className="error">
            <h1>OOPS!!</h1>
            <p>Something went wrong.</p>
            <p>{err.status + " : " + err.statusText}</p>
            <p>{err.data}</p>
            <p>Please try again later.</p>
        </div>
    );
}

export default Error;
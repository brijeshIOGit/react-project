import User from "./User";
import UserClass from "./UserClass";

const About = () => {
    return (
        <div className="about">
            <h1>About Us</h1>
            <p>This is a simple React application demonstrating the use of components and routing.</p>
            <p>We aim to provide a seamless user experience with easy navigation and interactive features.</p>
            <UserClass name={"Brijesh Class"}  location={"Delhi Class"}/>
        </div>
    );
}

export default About;
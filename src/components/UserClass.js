import React from "react";

class UserClass extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            userInfo:{
                name:"DUmmy name",
                location:"Dummy Location",
                avatar_url:"https://avatars.githubusercontent.com/u/12345678?v=4" // Placeholder avatar URL
            }
        }
    }
    async componentDidMount() {
        // You can fetch data here if needed
        const data = await fetch("https://api.github.com/users/brijeshIOGit");
        const json = await data.json();
        console.log(json);
        this.setState({
            userInfo: json
        });
    }
    render() {
        const { name, location,avatar_url } = this.state.userInfo;
        return (
            <div className="user-card">
                <img src={ avatar_url} width={100} alt="User Avatar" className="user-avatar" />
                <h1>Name: {name}</h1>
                <h2>Location: {location}</h2>
                <h3>Contact: @brijesh834</h3>

            </div>
        );
    }
}

export default UserClass;
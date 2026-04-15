import { Link } from "react-router-dom"; //it is used for navigation or routing
import { useState } from "react"; //it is used for state managment 
import axios from "axios"; //it is used to acces the API
const Signup = () => {
    // initialize the variables
    const [Username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [Phone, setPhone] = useState("");

    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState("");

    // an arrowfunction to submit user data
    const submit = async(e) => {
        e.PreventDefault();

        // update the state to be 
        setLoading("Please wait as we upload your data");

        try {
            // let the user enter their details
            // update the user details using the hooks
            // create an object called formdata()
            const data = new FormData();
            data.append('username', Username);
            data.append('email', email);
            data.append('password', password);
            data.append('phone', Phone);

            // post the data to the API 
            // CREATE AN OBJECT TO STORE THE API details
            const response = await axios.post("https://leemaina.alwaysdata.net/api/signup", data);

            // set the state to be loading 
            setLoading("Loading")
            setSuccess(response.data.message)

            // clear the input fields
            setUsername("");
            setEmail("");
            setPassword("");
            setPhone("");
        } catch(error){

            setLoading(""); //update the loading hook to be empty
            setError(error.message);
            console.log("An error occured")
        }
        
    }
    return(
       <div className="row justify-content-center mt-4">
            <div className="col-md-6 card shadow p-4 bg-info">
                <h2>Sign Up</h2>
                <form action="" onSubmit={submit}>
                    {loading}
                    {error}
                    {success}

                    <input type="text" className="form-control" value={Username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter Username" required />
                    <br />
                    <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email" required />
                    <br />
                    <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter Password.." required />
                    <br />
                    <input type="text" className="form-control" value={Phone} onChange={(e) => setPhone(e.target.value)} placeholder="Enter Your Phone Number" required />
                    <br />
                    <button type="submit" className="btn btn-primary">
                        Create Account
                    </button>
                </form>

                Already have an account? <Link to='/signin'>signin</Link>

            </div>
        </div>
    )
}

export default Signup;
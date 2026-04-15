import { useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

const Makepayment = () => {
    //extract the location of the recieved request
    const {product} = useLocation().state ||{};

    //create a hook to hold phone number
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");

    //create a submit function 
    const submit = async (e) => {
        e.preventDefault(); //prevents default actions

        //update the state using the setMessage fuinction
        setMessage("Please wait as we process!");

        //create an object of the formData()
        const data = new FormData();
        data.append("phone", phone);
        data.append("amount", product.product_cost);

        //post the data to the api
        const response = await axios.post("https://leemaina.alwaysdata.net/api/mpesa_payment", data

        
        );
        setMessage("Please complete payment in your phone");
        
    }

    return(
        <div className="bg-info col-md-4 card shadow">
            <h1 className="text-success">LIPA NA MPESA</h1>
            <p>Product name: {product.product_name}</p>
            <p>Product cost: {product.product_cost}</p>

            <form onSubmit={submit}>
                {message} <br />
                <input 
                    type="text"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />
                <br /> <br />
                <button className="btn btn-dark">Make payment</button>
            </form>
        </div>
    );


};

export default Makepayment;





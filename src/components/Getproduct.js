import { useState, useEffect } from "react"; //for state managment
import axios from "axios"; //this is for the API acces 
import { Link, useNavigate } from "react-router-dom";

const Getproduct = () => {
    // initialize the hook 
    const [products, setProduct] = useState([]); //empty array
    const [loading, setLoading] = useState(""); //loading message to show loading state
    const [error, setError] = useState(""); //error messege to showing when an error occourd

    // create an object of use navigate 
    const navigate = useNavigate();

    //specify the location of our images
    const img_url = "https://leemaina.alwaysdata.net/static/images/";

    // functionto help fetch the data 
    const getproduct = async () => {
        //set the state to be loading
        setLoading("Please wait, we are retrieving the product...");

        // try - catch to assist managing the process 
        try {
            const response = await axios.get("https://leemaina.alwaysdata.net/api/get_products_details");
            setProduct(response.data);
            setLoading("");
            
        }catch(error){
                setLoading("");
                setError("There is an error!");
            }
    };

    //useEffect to help trigger the process of products fetching once the component has fully loaded
    useEffect(() =>{
        // call the function rensponsible for fetching tghe products
        getproduct();

    }, [])    
    return (
        <div className="row justify-content center mt-4">
            <h1 className="mt-5 bg-danger">Available products</h1>
            
            {/* bind the variables */}
            {loading && <p>{loading}</p>}
            {error && <p className="text-danger">{error}</p>}

            {/* map the product and display them */}
            {products.map((product) => (
                
                
                
                 
                    //create a ui for each product to be display on
                <div className="col-md-3 justify-content-center" key={product.id}>
                        {/* card to help display the products */}
                        <div className="card shadow card-margin">
                            {/* product image */}
                            <img className="product_img mt-4" src={img_url + product.product_photo} alt={product.product_name} />
                        </div>
                    <div className="card-body">
                        <h2>{product.product_name}</h2>
                        <p className="text-muted">{product.product_description}</p>
                        <p className="text-warning"><strong>cost:</strong>KES{product.product_cost}</p>
                        <br />

                        <button className="btn btn-dark mt-2 w-100" onClick={() => navigate("/makepayment", { state: { product } })}>{/*function to make button interactiv*/}buy now</button>
                        {/*link to a detailed view of the product*/}
                        <Link to={"/products/${product.id}"} className="btn btn-primary">view details</Link>
                    </div> 
                </div>          
            ))}
                
            
        </div>
    );
};

export default Getproduct;
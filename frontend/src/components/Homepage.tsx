import { useNavigate } from "react-router-dom";

function Homepage(){
    let navigate = useNavigate();

    return (
        <div>
            <p>Homepage</p>
            <button onClick={() => navigate('/books')}>Go to booklist</button>
        </div>
    )
}

export default Homepage;
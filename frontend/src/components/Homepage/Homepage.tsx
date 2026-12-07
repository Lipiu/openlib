import { useNavigate } from "react-router-dom";
import './Homepage.css';

function Homepage(){
    const navigate = useNavigate();

    return (
        <div className="home">
            <div className="frame">Openlib</div>
            <button onClick={() => navigate('/books')}>Browse books →</button>
        </div>
    )
}

export default Homepage;
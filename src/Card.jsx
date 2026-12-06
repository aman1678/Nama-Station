
function Card({title, description="", image}){
    return(
        <div className="card">
            <div className="card-image">
                <img src={image} alt="" loading="lazy"></img>
            </div>
            <div className="card-content">
                <h3>{title}</h3>
                <p>{description.replace("Stack: ", "")}</p>
                <span className="card-link">View on GitHub <span aria-hidden="true">↗</span></span>
            </div>
        </div>
    );
}

export default Card
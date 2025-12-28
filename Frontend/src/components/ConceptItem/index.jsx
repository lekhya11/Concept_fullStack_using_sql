const ConceptsItem = (props) => {
    const { details } = props 
    const {category,title,description,difficulty} = details
    return (
         <li className="concept-card">
            <h3>{title}</h3>
            <span className="category">{category}</span>
            <p>{description}</p>
            <button>{difficulty}</button>
        </li>
    )
}

export default ConceptsItem
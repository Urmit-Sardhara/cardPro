
function Card (props){

    return(
        
        <>
       
        <section className="card">
            <section className="top">
                <img src={props.logo} alt="" />
           <button>save</button>

            </section>
            <section className="middal">
            <h3>{props.name} <span>{props.date }</span></h3>
           
            <h4>{props.post}</h4>
            <section className="info">
                <p>{props.tag1}</p>
                <p>{props.tag2}</p>            
            </section>
            </section>
            <section className="bottom">
                <section>
                     <h5>{props.pay}</h5>
                <p>{props.location}</p>    
                </section>
               
                <button>Aply now</button>
            </section>
        </section>

        </>
    )
}

export default Card 
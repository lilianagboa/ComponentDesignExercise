import "./Card.css";
import Action from "./MissionAction.jsx";

function Card ({ missions }) { 
    return(
        <div className="card"> 
			<ul> 
				{missions.map(mission => 
					<li className="container" key={mission.id}>
						<b>{mission.name}</b> <Action />
						Status: {mission.status} <br />
						Crew: {mission.crew.join(", ")} <br />
					</li>
				)}
			</ul>
        </div>
    ); 
}

export default Card;
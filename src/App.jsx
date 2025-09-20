import { useState } from "react";
import "./App.css";
import Card from "./Card.jsx";
import Control from "./MissionControl.jsx";
import Action from "./MissionAction.jsx";

function App ()
{
	const INITIAL_MISSIONS = [
		{id: 1, name: "Mars Rover", status: "Planned", crew: ["Alice", "Bob"]},
		{id: 2, name: "Moon Base", status: "Active", crew: ["Charlie", "Dave"]},
		{id: 3, name: "Venus Observatory", status: "Planned", crew: ["Eve", "Frank"]},
		{id: 4, name: "Jupiter Moons Survey", status: "Completed", crew: ["Grace", "Hank"]},
		{id: 5, name: "Asteroid Belt Mining", status: "Active", crew: ["Ivy", "John"]},
		{id: 6, name: "Saturn Ring Research", status: "Planned", crew: ["Karen", "Leo"]},
		{id: 7, name: "Deep Space Probe", status: "Completed", crew: ["Mia", "Nolan"]},
		{id: 8, name: "Interstellar Observatory", status: "Planned", crew: ["Olivia", "Pete"]},
		{id: 9, name: "Neptune Atmospheric Study", status: "Active", crew: ["Quinn", "Rachel"]},
		{id: 10, name: "Pluto Reclamation", status: "Planned", crew: ["Sam", "Tina"]}
	];

  const [filter, setFilter] = useState("ALL");
  const filteredMissions = filter === "ALL" ? INITIAL_MISSIONS : INITIAL_MISSIONS.filter(mission => mission.status.toUpperCase() === filter);

  const [missions, setMissions] = useState(INITIAL_MISSIONS);
  function updateStatus(id, newStatus) { 
      setMissions(missions.map(m => m.id === id ? {...m, status: newStatus} : m));
  }

	return (
		<>
      <h1 className="title"> SPACE MISSION CONTROL: </h1>
      <Control setFilter={setFilter}/>

	  {missions.map(mission => (
  		<div key={mission.id}>
    		<Card missions={[mission]} />
    		<Action missionId={mission.id} updateStatus={updateStatus} />
 		 </div>
	))}
		</>
	);
}

export default App;

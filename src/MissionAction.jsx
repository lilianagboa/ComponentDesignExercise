import "./MissionAction.css";

function Action ({missionId, updateStatus}) {  
    return (
        <div id="action-buttons">
        <button onClick={() => updateStatus(missionId, "Active")} id="action"> Launch </button> {/*Changes status to "Active"*/}
        <button onClick={() => updateStatus(missionId, "Completed")} id="action"> Complete </button> {/*Changes status to "Completed"*/}
        </div>
    ); 
}

export default Action;
import "./MissionControl.css";

function Control({setFilter}) {  
    return (
        <div className="control-buttons">
        <button onClick={() => setFilter("ALL")} > ALL </button> {/*Shows all missions*/}
        <button onClick={() => setFilter("PLANNED")} > PLANNED </button> {/*Shows only missions with status "Planned"*/}
        <button onClick={() => setFilter("ACTIVE")} > ACTIVE </button> {/*Shows only missions with status "Active"*/}
        <button onClick={() => setFilter("COMPLETED")} > COMPLETED </button> {/*Shows only missions with status "Completed"*/}
        </div>
    );
}

export default Control;
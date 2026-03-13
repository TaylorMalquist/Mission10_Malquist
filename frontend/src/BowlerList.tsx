import { useState, useEffect } from "react";
import type {bowler} from "./types/bowler"


function BowlerList() {

    const [bowlers, setBowlers] = useState<bowler[]>([]);

    const fetchBowler = async () => {
        const response = await fetch('https://localhost:5000/api/Bowler');
        const data = await response.json();
        setBowlers(data);
    }

    useEffect(() => {
    fetchBowler();
}, []);

    return(
        <>
            <h1>Bowlers</h1>
            <table>
                <thead>
                    <tr>
                        <th>Bowler Name</th>
                        <th>Bowler Team Name</th>
                        <th>Bowler Address</th>
                        <th>Bowler City</th>
                        <th>Bowler State</th>
                        <th>Bowler Zip</th>
                        <th>Bowler Phone Number</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        bowlers.map((b) => (
                            <tr key={b.bowlerId}>
                                <td>{b.bowlerFirstName}{" "}{b.bowlerMiddleInit}{" "}{b.bowlerLastName}</td>
                                <td>{b.team.teamName}</td>
                                <td>{b.bowlerAddress}</td>
                                <td>{b.bowlerCity}</td>
                                <td>{b.bowlerState}</td>
                                <td>{b.bowlerZip}</td>
                                <td>{b.bowlerPhoneNumber}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </>
    );
}

export default BowlerList;
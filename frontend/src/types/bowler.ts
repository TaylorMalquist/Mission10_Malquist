export type bowler = {
    bowlerId: number;
    bowlerLastName: string;
    bowlerFirstName: string;
    bowlerMiddleInit: string;
    bowlerAddress: string;
    bowlerCity: string;
    bowlerState: string;
    bowlerZip: string;
    bowlerPhoneNumber: string;
    teamId: number;
    bowlerScores: null;
    team: {
        teamId: number;
      teamName: string;
      captainId: number;
      tourneyMatchEvenLaneTeams: [],
      tourneyMatchOddLaneTeams: []
    }
};
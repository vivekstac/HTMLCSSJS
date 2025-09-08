class Team {
  constructor(name) {
    this.name = name;
    this.teamPlayers = [];
  }

  addPlayer(player) {
    const teamPlayer = new TeamPlayer(player, this);
    this.teamPlayers.push(teamPlayer);
  }

  getPlayers() {
    return Array.from(new Set(this.teamPlayers.map(teamPlayer => teamPlayer.player)));
  }
}

class Player {
  constructor(name) {
    this.name = name;
    this.teamPlayers = [];
  }

  getTeams() {
    return Array.from(new Set(this.teamPlayers.map(teamPlayer => teamPlayer.team)));
  }
}

class TeamPlayer {
  constructor(player, team) {
    this.player = player;
    this.team = team;

    player.teamPlayers.push(this);
    team.teamPlayers.push(this);
  }
}

const team1 = new Team('Bravo Squard');
const team2 = new Team('Ghost Squard');

const player1 = new Player('capt.Price');
const player2 = new Player('Ghost');
const player3 = new Player('Soap');
const player4 = new Player('Gez');
const player5 = new Player('Matt');

team1.addPlayer(player1);
team1.addPlayer(player3);
team1.addPlayer(player5);
team2.addPlayer(player1);
team2.addPlayer(player2);
team2.addPlayer(player4);

console.log(team1.getPlayers(team1), "sdfe");
console.log('Team Name:', team1.name);
console.log(`Players in ${team1.name}:`, team1.getPlayers().map(player => player.name));
console.log("------");

console.log('Team Name:', team2.name);
console.log(`Players in ${team2.name}:`, team2.getPlayers().map(player => player.name));
console.log("------");

console.log('Player Name:', player1.name);
console.log(`Teams for ${player1.name}:`, player1.getTeams().map(team => team.name));
console.log("------");

console.log('Player Name:', player3.name);
console.log(`Teams for ${player3.name}:`, player3.getTeams().map(team => team.name));


// class Book {
//   bankLoanInterest = 10; // Private property

//   // Private method
//   GetLoanamonud(loadAmound) {
//     return loadAmound(loadAmound + (this.bankLoanInterest / 100))
//   }

//   setLoanamonud(loadAmound) {
//     this.loadAmound = 60000;
//     return this;
//   }
// }

// // const bank = new bank(Boolean)
// console.log(GetLoanamonud(60000));

// For Example: 
  
// class user { 
//   Private password = "qqqq";
//   GetPassword() {
//     return this;
//   }
// }
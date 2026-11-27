import '../App.css'
import { useEffect, useState } from "react";
import PageButton from '../Button';

interface Bot {
  Id: string;
  Name: string;
  Profile: string;
  Trophies: string[];
  points?: number
}

interface TrophyBot extends Bot {
  categories: Record<string, string[]>;
  categoryPoints: Record<string, number>;
  points: number;
}


const trophyCategories = [
  "WCC",
  "NCC",
  "ACC",
  "FCC",
  "LCC",
  "WCTourney",
  "WCDuos"
];


function getCategory(trophy: string) {

  if (/^S\d+_/.test(trophy)) {
    return "WCC";
  }

  return trophy.split("_")[0];

}


function getPoints(trophy: string, adjustType: boolean, adjustSeason: boolean) {

  let medalPoints = 0;

  if (trophy.includes("Gold")) {
    medalPoints = 3;
  }
  else if (trophy.includes("Silver")) {
    medalPoints = 2;
  }
  else if (trophy.includes("Bronze")) {
    medalPoints = 1;
  }

  const category = getCategory(trophy);


  if (category === "WCC" && adjustType) {
    medalPoints *= 3;
  }


  if (category === "NCC" && adjustType) {
    medalPoints *= 2;
  }

  if (adjustSeason) {
    if (trophy.includes("S2")) {
      medalPoints += 0.1;
    } else if (trophy.includes("S3")) {
      medalPoints += 0.2;
    } else if (trophy.includes("S4")) {
      medalPoints += 0.3;
    } else if (trophy.includes("S5")) {
      medalPoints += 0.4;
    } else if (trophy.includes("S6")) {
      medalPoints += 0.5;
    } else if (trophy.includes("S7")) {
      medalPoints += 0.6;
    } else if (trophy.includes("S8")) {
      medalPoints += 0.7;
    } else if (trophy.includes("S9")) {
      medalPoints += 0.8;
    }
  }


  return medalPoints;

}



function Trophies() {

  const [bots, setBots] = useState<TrophyBot[]>([]);
  const [, setSortType] = useState<string>("Total");
  const [adjustType, setAdjustType] = useState<boolean>(true);
  const [adjustSeason, setAdjustSeason] = useState<boolean>(false);


  useEffect(() => {

    fetch("/officialData.json")
      .then(res => res.json())
      .then((data: Bot[]) => {

        const trophyData = data.map(bot => {

          const categories: Record<string, string[]> = {};
          const categoryPoints: Record<string, number> = {};

          let totalPoints = 0;


          bot.Trophies.forEach(trophy => {

            const category = getCategory(trophy);
            const points = getPoints(trophy, adjustType, adjustSeason);


            if (!categories[category]) {
              categories[category] = [];
              categoryPoints[category] = 0;
            }


            categories[category].push(trophy);
            categoryPoints[category] += points;

            totalPoints += points;

          });

          if (totalPoints > 0) {

          }

          return {
            ...bot,
            categories,
            categoryPoints,
            points: totalPoints
          };

        });

        trophyData.sort((a,b) => b.points - a.points);

        let returnData: TrophyBot[] = [];

        for(let i = 0; i < trophyData.length; i++) {
          let bot: TrophyBot = trophyData[i];
          if (bot.points > 0) {
            returnData.push(bot);
          }
        }

        setBots(returnData);

      });

  }, [adjustSeason, adjustType]);



  function sortBy(type: string) {

    setSortType(type);

    const sorted = [...bots].sort((a,b) => {

      if (type === "Total") {
        return b.points - a.points;
      }

      return (
        (b.categoryPoints[type] ?? 0) -
        (a.categoryPoints[type] ?? 0)
      );

    });


    setBots(sorted);

  }



  return (
    <>
      <PageButton />
      <button
        onClick={() => setAdjustType(!adjustType)}
        style={{
          width: "120px",
          height: "40px",
          position: "absolute",
          top: 10,
          right: 10,
          backgroundColor: adjustType ? "limegreen" : "red"
        }}
      >
        Type
      </button>
      <button
        onClick={() => setAdjustSeason(!adjustSeason)}
        style={{
          width: "120px",
          height: "40px",
          position: "absolute",
          top: 60,
          right: 10,
          backgroundColor: adjustSeason ? "limegreen" : "red"
        }}
      >
        Season
      </button>
      <h2>Trophy Rankings</h2>
      <table id="seasonTable">
        <thead>
          <tr>
            <th>#</th>
            <th>Bot</th>
            <th>Profile</th>
            {trophyCategories.map(category => (
              <th
                key={category}
                onClick={() => sortBy(category)}
                style={{cursor:"pointer"}}
              >
                {category}
              </th>
            ))}
            <th
              onClick={() => sortBy("Total")}
              style={{cursor:"pointer"}}
            >
              Points
            </th>
          </tr>
        </thead>
        <tbody>
          {bots.map((bot,index) => (
            <tr key={bot.Id}>
              <td>
                {index + 1}
              </td>
              <td>
                {bot.Name}
              </td>
              <td>
                <img
                  className="botImg"
                  src={"/" + bot.Profile}
                  alt={bot.Name}
                />
              </td>
              {trophyCategories.map(category => (
                <td
                  key={category}
                  className="trophyCell"
                >
                  {bot.categories[category]?.map(trophy => (

                    <img
                      key={trophy}
                      className="trophyImg"
                      src={`/img/Trophy/${trophy}.png`}
                      title={trophy.replaceAll("_", " ")}
                      alt={trophy}
                    />
                  ))}
                  {bot.categoryPoints[category] &&
                    <div>
                      {adjustSeason ? bot.categoryPoints[category].toFixed(1) : bot.categoryPoints[category]} pts
                    </div>
                  }
                </td>
              ))}
              <td>
                {adjustSeason ? bot.points.toFixed(1) : bot.points}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}


export default Trophies;
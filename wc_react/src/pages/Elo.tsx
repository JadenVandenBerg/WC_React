import '../App.css'
import { useEffect, useMemo, useState } from "react";
import PageButton from '../Button'


function Elo() {
  const [bots, setBots] = useState([]);
  const [sortBy, setSortBy] = useState('Elo');
  const [sortOrder, setSortOrder] = useState('Descending');
  const [filterCreator, setFilterCreator] = useState("");
  const [filterDepth, setFilterDepth] = useState("");

  const [dataFile, setDataFile] = useState("/officialData.json");

  useEffect(() => {
    const fetchBots = async () => {
      const res = await fetch(dataFile, { cache: "no-store" });
      const data = await res.json();
      setBots(data);
    };

    fetchBots();

    if (dataFile.includes("data") || dataFile.includes("duos")) {
      const interval = setInterval(fetchBots, 1000);

      return () => clearInterval(interval);
    }
    
  }, [dataFile]);

  const getWinPct = (bot: any) => {
    const games = bot.WinsTotal + bot.LossesTotal + bot.DrawsTotal;
    return games === 0 ? 0 : (bot.WinsTotal / games) * 100;
  };

  const getDrawPct = (bot: any) => {
    const games = bot.WinsTotal + bot.LossesTotal + bot.DrawsTotal;
    return games === 0 ? 0 : (bot.DrawsTotal / games) * 100;
  };

  const getLossPct = (bot: any) => {
    const games = bot.WinsTotal + bot.LossesTotal + bot.DrawsTotal;
    return games === 0 ? 0 : (bot.LossesTotal / games) * 100;
  };

  const getAWinPct = (bot: any) => {
    const games = bot.WinsTotal + bot.LossesTotal + bot.DrawsTotal;
    return games === 0 ? 0 : ((bot.WinsTotal + (bot.DrawsTotal / 2)) / games) * 100;
  };

  const getRange = (bot: any) => {
    const range = bot.PeakElo - bot.MinElo;
    return range;
  };

  const getWinLoss = (bot: any) => {
    const wl = bot.WinsTotal / bot.LossesTotal;
    return wl;
  };

  const getWinDrawLoss = (bot: any) => {
    const wl = (bot.WinsTotal + bot.DrawsTotal) / bot.LossesTotal;
    return wl;
  };

  const getGames = (bot: any) => bot.WinsTotal + bot.LossesTotal + bot.DrawsTotal;

  const getClass = (bot: any) => {
    let classes = ["ZeroMove", "PointFiveMove", "OneMove", "OnePointFiveMove", "TwoMove", "TwoPointFiveMove", "ThreeMove", "ThreePointFiveMove", "FourMove", "FourPointFiveMove", "FiveMove", "FivePointFiveMove", "SixMove", "SixPointFiveMove", "SevenMove", "SevenPointFiveMove", "EightMove", "EightPointFiveMove", "NineMove", "NinePointFiveMove", "TenMove", "TenPointFiveMove"];
    
    for(let i = 0; i < classes.length; i++) {
      if (classes[i] == bot.Class) {
        return i;
      }
    }

    return 0;
  }

  const sortedBots = useMemo(() => {
    const copy = [...bots];
    copy.sort((a: any, b: any) => {
      let result = 0;
      if (sortBy === 'Win %') result = getWinPct(b) - getWinPct(a);
      else if (sortBy === 'Draw %') result = getDrawPct(b) - getDrawPct(a);
      else if (sortBy === 'Loss %') result = getLossPct(b) - getLossPct(a);
      else if (sortBy === 'Games Total') result = getGames(b) - getGames(a);
      else if (sortBy === 'Range') result = getRange(b) - getRange(a);
      else if (sortBy === 'Win / Loss') result = getWinLoss(b) - getWinLoss(a);
      else if (sortBy === 'WinDraw / Loss') result = getWinDrawLoss(b) - getWinDrawLoss(a);
      else if (sortBy === 'Max Elo') result = b.PeakElo - a.PeakElo;
      else if (sortBy === 'Min Elo') result = b.MinElo - a.MinElo;
      else if (sortBy === 'Adjusted Win %') result = getAWinPct(b) - getAWinPct(a);
      else if (sortBy === 'Trophies') result = parseFloat(getTrophiesValue(getDisplayTrophies(b.Trophies))) - parseFloat(getTrophiesValue(getDisplayTrophies(a.Trophies)));
      else if (sortBy === 'Depth') result = getClass(b) - getClass(a);
      else if (sortBy === 'Peak') result = getDistanceToPeak(b) - getDistanceToPeak(a);
      else result = b.Elo - a.Elo;
      return sortOrder === 'Descending' ? result : -result;
    });
    return copy;
  }, [bots, sortBy, sortOrder]);

  const DIVISION_SIZE = 8;
  const divisions = [];
  for (let i = 0; i < sortedBots.length; i += DIVISION_SIZE) {
    divisions.push(sortedBots.slice(i, i + DIVISION_SIZE));
  }

  function getDisplayTrophies(trophies: any) {
    return trophies.sort((a: any, b: any) => {return getTrophyValue(b) - getTrophyValue(a)}).slice(0, 5);
  }

  function getTrophiesValue(trophies: any) {
    trophies = getDisplayTrophies(trophies);
    if (trophies == null) {
      trophies = [];
    }
    let value = 0;
    trophies.forEach((element: any) => {
      value += getTrophyValue(element);
    });

    return value.toFixed(1);
  }

  function getTrophyValue(trophy: string): number {
    let value = 0;
    let val = 1;
    if (trophy.includes("NCC")) {
      value = 2;
    }
    else if (trophy.includes("WCTourney") || trophy.includes("LCC") || trophy.includes("ACC") || trophy.includes("FCC") || trophy.includes("Duos")) {
      value = 1;
    }
    else {
      value = 3;
      val = 0;
    }

    if (trophy.includes("Gold")) {
      value = value * 3;
    }
    else if (trophy.includes("Silver")) {
      value = value * 2;
    }

    let season = parseInt(trophy.split("_")[val].split("S")[1]);
    value = value + ((season / 10) - 0.1);

    return value;
  }

  function mapClass(class_: string) {

    if (class_ == "ZeroMove") {
      return 0;
    } else if (class_ == "PointFiveMove") {
      return 0.5;
    } else if (class_ == "OneMove") {
      return 1;
    } else if (class_ == "OnePointFiveMove") {
      return 1.5;
    } else if (class_ == "TwoMove") {
      return 2.0;
    } else if (class_ == "TwoPointFiveMove") {
      return 2.5;
    } else if (class_ == "ThreeMove") {
      return 3.0;
    } else if (class_ == "ThreePointFiveMove") {
      return 3.5;
    } else if (class_ == "FourMove") {
      return 4.0;
    } else if (class_ == "FourPointFiveMove") {
      return 4.5;
    } else if (class_ == "FiveMove") {
      return 5.0;
    } else if (class_ == "FivePointFiveMove") {
      return 5.5;
    } else if (class_ == "SixMove") {
      return 6.0;
    } else if (class_ == "SixPointFiveMove") {
      return 6.5;
    } else if (class_ == "SevenMove") {
      return 7.0;
    } else if (class_ == "SevenPointFiveMove") {
      return 7.5;
    } else if (class_ == "EightMove") {
      return 8.0;
    } else if (class_ == "EightPointFiveMove") {
      return 8.5;
    } else if (class_ == "NineMove") {
      return 9.0;
    } else if (class_ == "NinePointFiveMove") {
      return 9.5;
    } else if (class_ == "TenMove") {
      return 10.0;
    } else if (class_ == "TenPointFiveMove") {
      return 10.5;
    }

    return class_;
  }

  function getDistanceToPeak(bot: any) {
    return bot.PeakElo - bot.Elo;
  }

  return (
    <>
      <PageButton/>
      {divisions.map((divisionBots, divisionIndex) => (
        <div className="divisionContainer" key={divisionIndex}>
          <h2 className="divisionTitle">Division {divisionIndex + 1}</h2>

          {divisionBots.map((bot: any, index) => {
            const rank = divisionIndex * DIVISION_SIZE + index + 1;
            const games = getGames(bot);
            const winPct = getWinPct(bot).toFixed(1);
            const drawPct = getDrawPct(bot).toFixed(1);
            const lossPct = getLossPct(bot).toFixed(1);
            const awinPct = getAWinPct(bot).toFixed(2);
            const range = getRange(bot);
            const winLoss = getWinLoss(bot).toFixed(2);
            const winDrawLoss = getWinDrawLoss(bot).toFixed(2);
            const distanceToPeak = getDistanceToPeak(bot);

            const botInfoClassName = "botInfo " + bot.Class;

            return (
              <div className={"botRow " + (((filterCreator == "" || filterCreator == bot.Creator) && (filterDepth == "" || filterDepth == mapClass(bot.Class))) ? "" : "hidden")} key={bot.Id}>
                <img src={bot.Profile} alt={bot.Name} className="botProfile" />
                <div className={botInfoClassName}>
                  <div className="botTitle">#{rank} - {bot.Name}{bot.Trophies?.length > 0 && (
                  <div className='trophies' style={{ marginLeft: '8px' }}>
                    {getDisplayTrophies(bot.Trophies).map((trophy: string, i: number) => (
                      <img
                        key={i}
                        src={`./../img/Trophy/${trophy}.png`}
                        alt={trophy}
                        title={trophy.replace('_', ' ')}
                        style={{
                          width: '30px',
                          height: '30px',
                          verticalAlign: 'middle',
                          marginRight: '4px'
                        }}
                      />
                    ))}({getTrophiesValue(bot.Trophies)})
                  </div>
                )}</div>
                  <div className="botMeta">
                    <div><b>Elo: {bot.Elo}</b><span style={{ float: 'right' }}>Range: {bot.PeakElo} - {bot.MinElo} ({range})</span></div>
                    <div>AW%: {awinPct}%<span style={{ float: 'right' }}>Peak Distance: {distanceToPeak}</span></div>
                    <div>W/D/L (%): {bot.WinsTotal} ({winPct}%), {bot.DrawsTotal} ({drawPct}%), {bot.LossesTotal} ({lossPct}%)<span style={{ float: 'right' }}>Depth: {mapClass(bot.Class)}</span></div>
                    <div>W/L: {winLoss}, WD/L: {winDrawLoss}.<span style={{ float: 'right' }}>Creator: {bot.Creator}, Games: {games}</span></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ))}
      <div className="sortBar">
        <label htmlFor="sortBy"><b>Sort By: </b></label>
        <select id="sortBy" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="Elo">Elo</option>
          <option value="Win %">Win %</option>
          <option value="Draw %">Draw %</option>
          <option value="Loss %">Loss %</option>
          <option value="Adjusted Win %">Adjusted Win %</option>
          <option value="Win / Loss">Win / Loss</option>
          <option value="WinDraw / Loss">Win + Draw / Loss</option>
          <option value="Games Total">Games Total</option>
          <option value="Max Elo">Max Elo</option>
          <option value="Min Elo">Min Elo</option>
          <option value="Range">Range</option>
          <option value="Trophies">Trophies</option>
          <option value="Depth">Depth</option>
          <option value="Peak">Distance to Peak</option>
        </select>
        <label htmlFor="sortOrder" style={{ marginLeft: '12px' }}><b>Order: </b></label>
        <select id="sortOrder" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="Descending">Descending</option>
          <option value="Ascending">Ascending</option>
        </select><br />
        <label htmlFor="dataFile"><b>Data: </b></label>
        <select
          id="dataFile"
          value={dataFile}
          onChange={(e) => setDataFile(e.target.value)}
        >
          <option value="/data.json">Current</option>
          <option value="/officialData.json">WCC</option>
          <option value="/nccData.json">NCC</option>
          <option value="/accData.json">ACC</option>
          <option value="/fccData.json">FCC</option>
          <option value="/lccData.json">LCC</option>
          <option value="/duosData.json">Duos</option>
          <option value="/testingData.json">Testing</option>
          <option value="/allTestingData.json">All Testing</option>
          <option value="/testingNccData.json">NCC Testing</option>
        </select><br />
        <label htmlFor="filterCreator"><b>Filter Creator: </b></label>
        <select
          id="filterCreator"
          value={filterCreator}
          onChange={(e) => setFilterCreator(e.target.value)}
        >
          <option value="">None</option>
          <option value="Jaden">Jaden</option>
          <option value="Carter">Carter</option>
          <option value="Tazel">Tazel</option>
        </select><br />
        <label htmlFor="filterDepth"><b>Filter Depth: </b></label>
        <select
          id="filterDepth"
          value={filterDepth}
          onChange={(e) => setFilterDepth(e.target.value)}
        >
          <option value="">None</option>
          <option value="0">0</option>
          <option value="0.5">0.5</option>
          <option value="1">1</option>
          <option value="1.5">1.5</option>
          <option value="2">2</option>
          <option value="2.5">2.5</option>
          <option value="5">5</option>
          <option value="?">?</option>
        </select>
      </div>
    </>
  );
}

export default Elo;

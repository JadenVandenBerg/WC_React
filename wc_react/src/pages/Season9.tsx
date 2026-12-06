import '../App.css'
import PageButton from '../Button';

function formatPositions(currentPos: number, lastSeasonPos: number) {
  let color: string = 'yellow';
  if (lastSeasonPos - currentPos > 0) {
    color = 'green';
  }
  else if (currentPos - lastSeasonPos > 0) {
    color = 'red';
  }
  return (
    <td className={color}>{color == 'green' ? '+' : ''}{lastSeasonPos - currentPos}</td>
  );
}

function formatEloGain(currentElo: number, lastSeasonElo: number) {
  let color: string = 'yellow';
  if (lastSeasonElo - currentElo < 0) {
    color = 'green';
  }
  else if (currentElo - lastSeasonElo < 0) {
    color = 'red';
  }
  return (
    <td className={color}>{color == 'green' ? '+' : ''}{currentElo - lastSeasonElo}</td>
  );
}

function Season9() {

  return (
    <>
      <PageButton/>
      <h2>Season 9</h2>
      <table id="seasonTable">
        <tbody>
          <tr>
            <th>#</th>
            <th># +/-</th>
            <th>Bot</th>
            <th>Profile</th>
            <th>Elo</th>
            <th>+/-</th>
            <th>Wins</th>
            <th>Draws</th>
            <th>Losses</th>
          </tr>
          <tr>
            <td>1</td>
            {formatPositions(1, 2)}
            <td>Botnia and Herzebotvina</td>
            <td><img className="botImg" src="/img/BotniaAndHerzebotvina.png" alt="BotniaAndHerzebotvina" /></td>
            <td>1416</td>
            {formatEloGain(1416, 1304)}
            <td>{32 - 26}</td>
            <td>{2 - 1}</td>
            <td>{8 - 8}</td>
          </tr>
          <tr>
            <td>2</td>
            {formatPositions(2, 5)}
            <td>Bot That Does Stuff</td>
            <td><img className="botImg" src="/img/BotThatDoesStuff.png" alt="BotThatDoesStuff" /></td>
            <td>1323</td>
            {formatEloGain(1323, 1211)}
            <td>{14 - 9}</td>
            <td>{2 - 2}</td>
            <td>{5 - 3}</td>
          </tr>
          <tr>
            <td>3</td>
            {formatPositions(3, 1)}
            <td>Thinking Bot</td>
            <td><img className="botImg" src="/img/ThinkingBot.png" alt="ThinkingBot" /></td>
            <td>1274</td>
            {formatEloGain(1274, 1337)}
            <td>{31 - 28}</td>
            <td>{5 - 5}</td>
            <td>{13 - 9}</td>
          </tr>
          <tr>
            <td>4</td>
            {formatPositions(4, 7)}
            <td>1.5 Move Bot</td>
            <td><img className="botImg" src="/img/OnePointFiveMoveBot.png" alt="OnePointFiveMoveBot" /></td>
            <td>1238</td>
            {formatEloGain(1238, 1201)}
            <td>{18 - 14}</td>
            <td>{1 - 1}</td>
            <td>{9 - 6}</td>
          </tr>
          <tr>
            <td>5</td>
            {formatPositions(5, 4)}
            <td>Botkrieg</td>
            <td><img className="botImg" src="/img/Botkrieg.png" alt="Botkrieg" /></td>
            <td>1222</td>
            {formatEloGain(1222, 1217)}
            <td>{20 - 17}</td>
            <td>{1 - 1}</td>
            <td>{14 - 10}</td>
          </tr>
          <tr>
            <td>6</td>
            {formatPositions(6, 15)}
            <td>Egbot</td>
            <td><img className="botImg" src="/img/Egbot.png" alt="Egbot" /></td>
            <td>1203</td>
            {formatEloGain(1203, 1127)}
            <td>{11 - 6}</td>
            <td>{0 - 0}</td>
            <td>{3 - 1}</td>
          </tr>
          <tr>
            <td>7</td>
            {formatPositions(7, 10)}
            <td>Kamikaze Bot</td>
            <td><img className="botImg" src="/img/KamikazeBot.png" alt="KamikazeBot" /></td>
            <td>1196</td>
            {formatEloGain(1196, 1165)}
            <td>{23 - 19}</td>
            <td>{13 - 12}</td>
            <td>{20 - 18}</td>
          </tr>
          <tr>
            <td>8</td>
            {formatPositions(8, 3)}
            <td>Thinking Bot II</td>
            <td><img className="botImg" src="/img/ThinkingBotII.png" alt="ThinkingBotII" /></td>
            <td>1181</td>
            {formatEloGain(1181, 1280)}
            <td>{21 - 19}</td>
            <td>{3 - 3}</td>
            <td>{11 - 6}</td>
          </tr>
          <tr>
            <td>9</td>
            {formatPositions(9, 14)}
            <td>Two Move Bot</td>
            <td><img className="botImg" src="/img/TwoMoveBot.png" alt="TwoMoveBot" /></td>
            <td>1157</td>
            {formatEloGain(1157, 1132)}
            <td>{26 - 23}</td>
            <td>{6 - 5}</td>
            <td>{17 - 14}</td>
          </tr>
          <tr>
            <td>10</td>
            {formatPositions(10, 12)}
            <td>Bot With a Clock</td>
            <td><img className="botImg" src="/img/BotWithAClock.png" alt="BotWithAClock" /></td>
            <td>1150</td>
            {formatEloGain(1150, 1144)}
            <td>{16 - 13}</td>
            <td>{2 - 1}</td>
            <td>{10 - 7}</td>
          </tr>
          <tr>
            <td>11</td>
            {formatPositions(11, 8)}
            <td>Laser Bot</td>
            <td><img className="botImg" src="/img/LaserBot.png" alt="LaserBot" /></td>
            <td>1148</td>
            {formatEloGain(1148, 1194)}
            <td>{19 - 17}</td>
            <td>{8 - 8}</td>
            <td>{15 - 10}</td>
          </tr>
          <tr>
            <td>12</td>
            {formatPositions(12, 6)}
            <td>Bot by the Book</td>
            <td><img className="botImg" src="/img/BotbytheBook.png" alt="BotbytheBook" /></td>
            <td>1148</td>
            {formatEloGain(1148, 1206)}
            <td>{12 - 10}</td>
            <td>{3 - 2}</td>
            <td>{6 - 2}</td>
          </tr>
          <tr>
            <td>13</td>
            {formatPositions(13, 20)}
            <td>Nearsighted Bot</td>
            <td><img className="botImg" src="/img/NearsightedBot.png" alt="NearsightedBot" /></td>
            <td>1140</td>
            {formatEloGain(1140, 1071)}
            <td>{9 - 5}</td>
            <td>{1 - 0}</td>
            <td>{4 - 2}</td>
          </tr>
          <tr>
            <td>14</td>
            {formatPositions(14, 11)}
            <td>Colin McBot</td>
            <td><img className="botImg" src="/img/ColinMcBot.png" alt="ColinMcBot" /></td>
            <td>1134</td>
            {formatEloGain(1134, 1146)}
            <td>{12 - 9}</td>
            <td>{2 - 1}</td>
            <td>{7 - 4}</td>
          </tr>
          <tr>
            <td>15</td>
            {formatPositions(15, 13)}
            <td>Weighting Bot</td>
            <td><img className="botImg" src="/img/WeightingBot.png" alt="WeightingBot" /></td>
            <td>1134</td>
            {formatEloGain(1134, 1138)}
            <td>{12 - 9}</td>
            <td>{3 - 2}</td>
            <td>{6 - 3}</td>
          </tr>
          <tr>
            <td>16</td>
            <td className='yellow'>New</td>
            <td>ChatterBot</td>
            <td><img className="botImg" src="/img/ChatterBot.png" alt="ChatterBot" /></td>
            <td>1121</td>
            {formatEloGain(1121, 1000)}
            <td>{5 - 0}</td>
            <td>{2 - 0}</td>
            <td>{0 - 0}</td>
          </tr>
          <tr>
            <td>17</td>
            {formatPositions(16, 16)}
            <td>G2 E-Bot</td>
            <td><img className="botImg" src="/img/G2-EBot.png" alt="G2-EBot" /></td>
            <td>1107</td>
            {formatEloGain(1107, 1126)}
            <td>{28 - 26}</td>
            <td>{6 - 5}</td>
            <td>{22 - 18}</td>
          </tr>
          <tr>
            <td>18</td>
            <td className='yellow'>New</td>
            <td>Bots and Ladders</td>
            <td><img className="botImg" src="/img/BotsAndLadders.png" alt="BotsAndLadders" /></td>
            <td>1091</td>
            {formatEloGain(1091, 1000)}
            <td>{5 - 0}</td>
            <td>{0 - 0}</td>
            <td>{2 - 0}</td>
          </tr>
          <tr>
            <td>19</td>
            {formatPositions(17, 9)}
            <td>Mercenary Bot</td>
            <td><img className="botImg" src="/img/MercenaryBot.png" alt="MercenaryBot" /></td>
            <td>1073</td>
            {formatEloGain(1073, 1176)}
            <td>{16 - 15}</td>
            <td>{5 - 3}</td>
            <td>{14 - 10}</td>
          </tr>
          <tr>
            <td>20</td>
            {formatPositions(18, 25)}
            <td>Equality Bot</td>
            <td><img className="botImg" src="/img/EqualityBot.png" alt="EqualityBot" /></td>
            <td>1070</td>
            {formatEloGain(1070, 1037)}
            <td>{18 - 16}</td>
            <td>{17 - 12}</td>
            <td>{14 - 14}</td>
          </tr>
          <tr>
            <td>21</td>
            {formatPositions(19, 24)}
            <td>Migrating Bot</td>
            <td><img className="botImg" src="/img/MigratingBot.png" alt="MigratingBot" /></td>
            <td>1066</td>
            {formatEloGain(1066, 1041)}
            <td>{19 - 17}</td>
            <td>{7 - 4}</td>
            <td>{16 - 14}</td>
          </tr>
          <tr>
            <td>22</td>
            {formatPositions(20, 17)}
            <td>Bottus Maximus</td>
            <td><img className="botImg" src="/img/BottusMaximus.png" alt="BottusMaximus" /></td>
            <td>1065</td>
            {formatEloGain(1065, 1097)}
            <td>{24 - 21}</td>
            <td>{20 - 19}</td>
            <td>{19 - 16}</td>
          </tr>
          <tr>
            <td>23</td>
            {formatPositions(21, 26)}
            <td>Self Absorbed Bot</td>
            <td><img className="botImg" src="/img/SelfAbsorbedBot.png" alt="SelfAbsorbedBot" /></td>
            <td>1062</td>
            {formatEloGain(1062, 1029)}
            <td>{6 - 3}</td>
            <td>{4 - 2}</td>
            <td>{4 - 2}</td>
          </tr>
          <tr>
            <td>24</td>
            {formatPositions(22, 19)}
            <td>Bot With a Plot</td>
            <td><img className="botImg" src="/img/BotWithAPlot.png" alt="BotWithAPlot" /></td>
            <td>1061</td>
            {formatEloGain(1061, 1071)}
            <td>{15 - 12}</td>
            <td>{9 - 7}</td>
            <td>{11 - 9}</td>
          </tr>
          <tr>
            <td>25</td>
            {formatPositions(23, 36)}
            <td>One Move Bot</td>
            <td><img className="botImg" src="/img/OneMoveBot.png" alt="OneMoveBot" /></td>
            <td>1057</td>
            {formatEloGain(1057, 974)}
            <td>{23 - 18}</td>
            <td>{12 - 11}</td>
            <td>{21 - 20}</td>
          </tr>
          <tr>
            <td>26</td>
            {formatPositions(24, 21)}
            <td>Abilibot</td>
            <td><img className="botImg" src="/img/Abilibot.png" alt="Abilibot" /></td>
            <td>1057</td>
            {formatEloGain(1057, 1057)}
            <td>{15 - 14}</td>
            <td>{21 - 17}</td>
            <td>{13 - 11}</td>
          </tr>
          <tr>
            <td>27</td>
            {formatPositions(25, 18)}
            <td>Bot 618</td>
            <td><img className="botImg" src="/img/Bot618.png" alt="Bot618" /></td>
            <td>1053</td>
            {formatEloGain(1053, 1079)}
            <td>{14 - 11}</td>
            <td>{8 - 7}</td>
            <td>{13 - 10}</td>
          </tr>
          <tr>
            <td>28</td>
            {formatPositions(26, 38)}
            <td>Lazy Bot</td>
            <td><img className="botImg" src="/img/LazyBot.png" alt="LazyBot" /></td>
            <td>1048</td>
            {formatEloGain(1048, 966)}
            <td>{11 - 8}</td>
            <td>{18 - 14}</td>
            <td>{6 - 6}</td>
          </tr>
          <tr>
            <td>29</td>
            <td className='yellow'>New</td>
            <td>Bots Limited</td>
            <td><img className="botImg" src="/img/BotsLimited.png" alt="BotsLimited" /></td>
            <td>1042</td>
            {formatEloGain(1042, 1000)}
            <td>{4 - 0}</td>
            <td>{1 - 0}</td>
            <td>{2 - 0}</td>
          </tr>
          <tr>
            <td>30</td>
            {formatPositions(27, 22)}
            <td>Christopher Columbot</td>
            <td><img className="botImg" src="/img/ChristopherColumbot.png" alt="ChristopherColumbot" /></td>
            <td>1034</td>
            {formatEloGain(1034, 1048)}
            <td>{21 - 20}</td>
            <td>{8 - 4}</td>
            <td>{20 - 18}</td>
          </tr>
          <tr>
            <td>31</td>
            {formatPositions(28, 23)}
            <td>Savage Beastbot</td>
            <td><img className="botImg" src="/img/SavageBeastBot.png" alt="SavageBeastBot" /></td>
            <td>1032</td>
            {formatEloGain(1032, 1044)}
            <td>{18 - 16}</td>
            <td>{20 - 18}</td>
            <td>{18 - 15}</td>
          </tr>
          <tr>
            <td>32</td>
            {formatPositions(29, 29)}
            <td>Bloodbot</td>
            <td><img className="botImg" src="/img/Bloodbot.png" alt="Bloodbot" /></td>
            <td>1023</td>
            {formatEloGain(1023, 1011)}
            <td>{24 - 22}</td>
            <td>{18 - 15}</td>
            <td>{21 - 19}</td>
          </tr>
          <tr>
            <td>33</td>
            {formatPositions(30, 27)}
            <td>Shield Bot</td>
            <td><img className="botImg" src="/img/ShieldBot.png" alt="ShieldBot" /></td>
            <td>1021</td>
            {formatEloGain(1021, 1025)}
            <td>{17 - 15}</td>
            <td>{30 - 27}</td>
            <td>{16 - 14}</td>
          </tr>
          <tr>
            <td>34</td>
            {formatPositions(31, 40)}
            <td>Gambling Bot</td>
            <td><img className="botImg" src="/img/GamblingBot.png" alt="GamblingBot" /></td>
            <td>1019</td>
            {formatEloGain(1019, 961)}
            <td>{12 - 8}</td>
            <td>{4 - 3}</td>
            <td>{12 - 10}</td>
          </tr>
          <tr>
            <td>35</td>
            {formatPositions(32, 48)}
            <td>Marching Bot</td>
            <td><img className="botImg" src="/img/MarchingBot.png" alt="MarchingBot" /></td>
            <td>1011</td>
            {formatEloGain(1011, 901)}
            <td>{15 - 10}</td>
            <td>{13 - 12}</td>
            <td>{14 - 13}</td>
          </tr>
          <tr>
            <td>36</td>
            {formatPositions(33, 41)}
            <td>Assassin Bot</td>
            <td><img className="botImg" src="/img/AssassinBot.png" alt="AssassinBot" /></td>
            <td>1010</td>
            {formatEloGain(1010, 936)}
            <td>{27 - 22}</td>
            <td>{8 - 7}</td>
            <td>{28 - 27}</td>
          </tr>
          <tr>
            <td>37</td>
            {formatPositions(34, 31)}
            <td>Virus Bot</td>
            <td><img className="botImg" src="/img/VirusBot.png" alt="VirusBot" /></td>
            <td>999</td>
            {formatEloGain(999, 1000)}
            <td>{8 - 5}</td>
            <td>{5 - 4}</td>
            <td>{8 - 5}</td>
          </tr>
          <tr>
            <td>38</td>
            {formatPositions(35, 28)}
            <td>YOLO Bot</td>
            <td><img className="botImg" src="/img/YOLOBot.png" alt="YOLOBot" /></td>
            <td>997</td>
            {formatEloGain(997, 1019)}
            <td>{12 - 10}</td>
            <td>{4 - 2}</td>
            <td>{12 - 9}</td>
          </tr>
          <tr>
            <td>39</td>
            <td className='yellow'>New</td>
            <td>Bot of War</td>
            <td><img className="botImg" src="/img/BotofWar.png" alt="BotofWar" /></td>
            <td>997</td>
            {formatEloGain(997, 1000)}
            <td>{1 - 0}</td>
            <td>{5 - 0}</td>
            <td>{1 - 0}</td>
          </tr>
          <tr>
            <td>40</td>
            {formatPositions(36, 35)}
            <td>Pawn Bot</td>
            <td><img className="botImg" src="/img/PawnBot.png" alt="PawnBot" /></td>
            <td>996</td>
            {formatEloGain(996, 977)}
            <td>{25 - 22}</td>
            <td>{14 - 12}</td>
            <td>{24 - 22}</td>
          </tr>
          <tr>
            <td>41</td>
            {formatPositions(37, 32)}
            <td>Botdefender</td>
            <td><img className="botImg" src="/img/BotDefender.png" alt="BotDefender" /></td>
            <td>996</td>
            {formatEloGain(996, 992)}
            <td>{12 - 10}</td>
            <td>{26 - 23}</td>
            <td>{11 - 9}</td>
          </tr>
          <tr>
            <td>42</td>
            {formatPositions(38, 56)}
            <td>Restrictor Bot</td>
            <td><img className="botImg" src="/img/RestrictorBot.png" alt="RestrictorBot" /></td>
            <td>993</td>
            {formatEloGain(993, 841)}
            <td>{18 - 13}</td>
            <td>{11 - 9}</td>
            <td>{20 - 20}</td>
          </tr>
          <tr>
            <td>43</td>
            {formatPositions(39, 30)}
            <td>Hitman Bot</td>
            <td><img className="botImg" src="/img/HitmanBot.png" alt="HitmanBot" /></td>
            <td>991</td>
            {formatEloGain(991, 1000)}
            <td>{17 - 16}</td>
            <td>{13 - 8}</td>
            <td>{19 - 18}</td>
          </tr>
          <tr>
            <td>44</td>
            {formatPositions(40, 44)}
            <td>Balance Bot</td>
            <td><img className="botImg" src="/img/BalanceBot.png" alt="BalanceBot" /></td>
            <td>972</td>
            {formatEloGain(972, 922)}
            <td>{13 - 10}</td>
            <td>{8 - 6}</td>
            <td>{14 - 12}</td>
          </tr>
          <tr>
            <td>45</td>
            {formatPositions(41, 33)}
            <td>Aggro Bot</td>
            <td><img className="botImg" src="/img/AggroBot.png" alt="AggroBot" /></td>
            <td>963</td>
            {formatEloGain(963, 988)}
            <td>{8 - 6}</td>
            <td>{3 - 2}</td>
            <td>{10 - 6}</td>
          </tr>
          <tr>
            <td>46</td>
            <td className='yellow'>New</td>
            <td>Battle Bot</td>
            <td><img className="botImg" src="/img/BattleBot.png" alt="BattleBot" /></td>
            <td>958</td>
            {formatEloGain(958, 1000)}
            <td>{1 - 0}</td>
            <td>{3 - 0}</td>
            <td>{3 - 0}</td>
          </tr>
          <tr>
            <td>47</td>
            {formatPositions(42, 50)}
            <td>One Piece Random Bot</td>
            <td><img className="botImg" src="/img/OnePieceRandomBot.png" alt="OnePieceRandomBot" /></td>
            <td>951</td>
            {formatEloGain(951, 892)}
            <td>{20 - 16}</td>
            <td>{14 - 12}</td>
            <td>{22 - 21}</td>
          </tr>
          <tr>
            <td>48</td>
            {formatPositions(43, 49)}
            <td>Speedrunner Bot</td>
            <td><img className="botImg" src="/img/SpeedRunnerBot.png" alt="SpeedRunnerBot" /></td>
            <td>946</td>
            {formatEloGain(946, 901)}
            <td>{8 - 5}</td>
            <td>{17 - 13}</td>
            <td>{10 - 10}</td>
          </tr>
          <tr>
            <td>49</td>
            <td className='yellow'>New</td>
            <td>Bottus Minimus</td>
            <td><img className="botImg" src="/img/BottusMinimus.png" alt="BottusMinimus" /></td>
            <td>942</td>
            {formatEloGain(942, 1000)}
            <td>{1 - 0}</td>
            <td>{2 - 0}</td>
            <td>{4 - 0}</td>
          </tr>
          <tr>
            <td>50</td>
            <td className='yellow'>New</td>
            <td>Farsighted Bot</td>
            <td><img className="botImg" src="/img/FarsightedBot.png" alt="FarsightedBot" /></td>
            <td>928</td>
            {formatEloGain(928, 1000)}
            <td>{2 - 0}</td>
            <td>{1 - 0}</td>
            <td>{4 - 0}</td>
          </tr>
          <tr>
            <td>51</td>
            {formatPositions(44, 34)}
            <td>Both</td>
            <td><img className="botImg" src="/img/Both.png" alt="Both" /></td>
            <td>924</td>
            {formatEloGain(924, 980)}
            <td>{5 - 3}</td>
            <td>{1 - 0}</td>
            <td>{8 - 4}</td>
          </tr>
          <tr>
            <td>52</td>
            {formatPositions(45, 37)}
            <td>Coinbot</td>
            <td><img className="botImg" src="/img/Coinbot.png" alt="Coinbot" /></td>
            <td>918</td>
            {formatEloGain(918, 968)}
            <td>{4 - 2}</td>
            <td>{3 - 2}</td>
            <td>{7 - 3}</td>
          </tr>
          <tr>
            <td>53</td>
            {formatPositions(46, 46)}
            <td>Blind as a Bot</td>
            <td><img className="botImg" src="/img/BlindAsABot.png" alt="BlindAsABot" /></td>
            <td>916</td>
            {formatEloGain(916, 915)}
            <td>{10 - 7}</td>
            <td>{5 - 4}</td>
            <td>{13 - 10}</td>
          </tr>
          <tr>
            <td>54</td>
            {formatPositions(47, 45)}
            <td>Bots United</td>
            <td><img className="botImg" src="/img/BotsUtd.png" alt="BotsUtd" /></td>
            <td>877</td>
            {formatEloGain(877, 915)}
            <td>{16 - 14}</td>
            <td>{6 - 4}</td>
            <td>{20 - 17}</td>
          </tr>
          <tr>
            <td>55</td>
            <td className='yellow'>New</td>
            <td>Absobot Zero</td>
            <td><img className="botImg" src="/img/AbsobotZero.png" alt="AbsobotZero" /></td>
            <td>875</td>
            {formatEloGain(875, 1000)}
            <td>{0 - 0}</td>
            <td>{2 - 0}</td>
            <td>{5 - 0}</td>
          </tr>
          <tr>
            <td>56</td>
            {formatPositions(48, 51)}
            <td>5x Random Bot</td>
            <td><img className="botImg" src="/img/5xRandomBot.png" alt="5xRandomBot" /></td>
            <td>872</td>
            {formatEloGain(872, 887)}
            <td>{19 - 17}</td>
            <td>{19 - 16}</td>
            <td>{25 - 23}</td>
          </tr>
          <tr>
            <td>57</td>
            {formatPositions(49, 47)}
            <td>Botgrabber</td>
            <td><img className="botImg" src="/img/Botgrabber.png" alt="Botgrabber" /></td>
            <td>872</td>
            {formatEloGain(872, 912)}
            <td>{2 - 1}</td>
            <td>{5 - 2}</td>
            <td>{7 - 4}</td>
          </tr>
          <tr>
            <td>58</td>
            {formatPositions(50, 53)}
            <td>Counting Bot</td>
            <td><img className="botImg" src="/img/CountingBot.png" alt="CountingBot" /></td>
            <td>863</td>
            {formatEloGain(863, 859)}
            <td>{14 - 11}</td>
            <td>{9 - 8}</td>
            <td>{19 - 16}</td>
          </tr>
          <tr>
            <td>59</td>
            {formatPositions(51, 43)}
            <td>Botfish</td>
            <td><img className="botImg" src="/img/Botfish.png" alt="Botfish" /></td>
            <td>857</td>
            {formatEloGain(857, 929)}
            <td>{11 - 10}</td>
            <td>{12 - 10}</td>
            <td>{19 - 15}</td>
          </tr>
          <tr>
            <td>60</td>
            {formatPositions(52, 39)}
            <td>Inequality Bot</td>
            <td><img className="botImg" src="/img/InequalityBot.png" alt="InequalityBot" /></td>
            <td>855</td>
            {formatEloGain(855, 966)}
            <td>{2 - 1}</td>
            <td>{5 - 4}</td>
            <td>{7 - 2}</td>
          </tr>
          <tr>
            <td>61</td>
            {formatPositions(53, 60)}
            <td>Idiot Bot</td>
            <td><img className="botImg" src="/img/IdiotBot.png" alt="IdiotBot" /></td>
            <td>849</td>
            {formatEloGain(849, 787)}
            <td>{11 - 8}</td>
            <td>{30 - 26}</td>
            <td>{22 - 22}</td>
          </tr>
          <tr>
            <td>62</td>
            {formatPositions(54, 42)}
            <td>BOTential</td>
            <td><img className="botImg" src="/img/BOTential.png" alt="BOTential" /></td>
            <td>849</td>
            {formatEloGain(849, 934)}
            <td>{19 - 19}</td>
            <td>{20 - 16}</td>
            <td>{24 - 21}</td>
          </tr>
          <tr>
            <td>63</td>
            {formatPositions(55, 59)}
            <td>Berserker Bot</td>
            <td><img className="botImg" src="/img/BerserkerBot.png" alt="BerserkerBot" /></td>
            <td>833</td>
            {formatEloGain(833, 793)}
            <td>{5 - 2}</td>
            <td>{4 - 1}</td>
            <td>{12 - 11}</td>
          </tr>
          <tr>
            <td>64</td>
            {formatPositions(56, 57)}
            <td>Random Bot</td>
            <td><img className="botImg" src="/img/RandomBot.png" alt="RandomBot" /></td>
            <td>802</td>
            {formatEloGain(802, 825)}
            <td>{16 - 14}</td>
            <td>{18 - 15}</td>
            <td>{22 - 20}</td>
          </tr>
          <tr>
            <td>65</td>
            {formatPositions(57, 58)}
            <td>Negative One Move Bot</td>
            <td><img className="botImg" src="/img/NegativeOneMoveBot.png" alt="NegativeOneMoveBot" /></td>
            <td>798</td>
            {formatEloGain(798, 798)}
            <td>{7 - 3}</td>
            <td>{8 - 8}</td>
            <td>{13 - 10}</td>
          </tr>
          <tr>
            <td>66</td>
            {formatPositions(58, 62)}
            <td>Amazeing Bot</td>
            <td><img className="botImg" src="/img/AmazeingBot.png" alt="AmazeingBot" /></td>
            <td>791</td>
            {formatEloGain(791, 750)}
            <td>{2 - 0}</td>
            <td>{8 - 4}</td>
            <td>{11 - 10}</td>
          </tr>
          <tr>
            <td>67</td>
            {formatPositions(59, 52)}
            <td>Bottom</td>
            <td><img className="botImg" src="/img/Bottom.png" alt="Bottom" /></td>
            <td>790</td>
            {formatEloGain(790, 885)}
            <td>{0 - 0}</td>
            <td>{5 - 2}</td>
            <td>{9 - 5}</td>
          </tr>
          <tr>
            <td>68</td>
            {formatPositions(60, 55)}
            <td>Adventurous King Bot</td>
            <td><img className="botImg" src="/img/AdventurousKingBot.png" alt="AdventurousKingBot" /></td>
            <td>786</td>
            {formatEloGain(786, 845)}
            <td>{9 - 9}</td>
            <td>{30 - 26}</td>
            <td>{17 - 14}</td>
          </tr>
          <tr>
            <td>69</td>
            {formatPositions(61, 54)}
            <td>Sickly Bot Child</td>
            <td><img className="botImg" src="/img/SicklyBotChild.png" alt="SicklyBotChild" /></td>
            <td>764</td>
            {formatEloGain(764, 855)}
            <td>{6 - 6}</td>
            <td>{4 - 1}</td>
            <td>{18 - 14}</td>
          </tr>
          <tr>
            <td>70</td>
            {formatPositions(62, 63)}
            <td>Bot Ross</td>
            <td><img className="botImg" src="/img/BotRoss.png" alt="BotRoss" /></td>
            <td>759</td>
            {formatEloGain(759, 728)}
            <td>{7 - 4}</td>
            <td>{29 - 28}</td>
            <td>{20 - 17}</td>
          </tr>
          <tr>
            <td>71</td>
            {formatPositions(63, 64)}
            <td>Bothoven</td>
            <td><img className="botImg" src="/img/Bothoven.png" alt="Bothoven" /></td>
            <td>707</td>
            {formatEloGain(707, 721)}
            <td>{2 - 1}</td>
            <td>{14 - 10}</td>
            <td>{12 - 10}</td>
          </tr>
          <tr>
            <td>72</td>
            {formatPositions(64, 61)}
            <td>Lobotomy</td>
            <td><img className="botImg" src="/img/Lobotomy.png" alt="Lobotomy" /></td>
            <td>627</td>
            {formatEloGain(627, 764)}
            <td>{2 - 2}</td>
            <td>{18 - 17}</td>
            <td>{22 - 16}</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

export default Season9;

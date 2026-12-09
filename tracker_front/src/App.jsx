import './style/style.css'
import { useState, useEffect,useRef } from 'react'
function App() {
  const date = new Date();
  const today = date.toLocaleDateString('uk-UA', {
    day: 'numeric',
    month: 'long',
  });
  const year = date.getFullYear();
  const month = date.getMonth();
  const [currentAddedColor, setCurrentAddedColor] = useState('blue');
  const [currentDate, setCurrentDate] = useState();
  const [selectedActivity,setSelectedActivity] = useState('sport');
  const [activeBtn,setActiveBtn] = useState('day');
  const btns = [
    {
      label:'день',
      value:'day',
      id:1
    },
    {
      label:'тиждень',
      value:'week',
      id:2
    },
    {
      label:'місяць',
      value:'month',
      id:3
    },
  ]
  const [cards, setCards] = useState([
    {
      id:1,
      title:'sport',
      time:120,
      color:'blue'
    },
    {
      id:2,
      title:'programming',
      time:60,
      color:'green'
    }
  ])
  const [timeInput,setTimeInput] = useState('');


  function addActivity(newActivity) {
    const doesExist = cards.some((act_card) => act_card.title == newActivity.title)
    if(doesExist) {
      setCards((prev) =>
        prev.map(item => {
          if(item.title == newActivity.title) {
            return {...item, time: item.time + newActivity.time}
          }
          return item;
        }
      )
      )
    } else {
      setCards(prev => [...prev, newActivity])
    }
  }

  function changeCurrentDate(newDate) {
    if(newDate === currentDate){} 

    else {
      setCurrentDate(newDate);
      setActiveBtn(newDate)
    }
  }

  function setDatas(act,col) {
      setSelectedActivity(act);
      setCurrentAddedColor(col);
  }
  return (
    <>
      <div id='main'>
        <div id="content">
          <div id="dashboardManagement">
            <div id="currentDate">
              <img src="../assets/arrow_left.svg" alt="" />
              <span id='date'>Активність за {today}</span> 
              <img src="../assets/arrow_right.svg" alt="" />
            </div>
          </div>
          <div id="cards">
            <div className='card'>
              <div id="periodSelector">
                {/* <button 
                className={activeBtn == day ? 'changeDayBtn active': 'changeDayBtn'} 
                value='day'>День</button>
                <button className={activeBtn == day ? 'changeDayBtn active': 'changeDayBtn'} value='week'>Тиждень</button>
                <button className={activeBtn == day ? 'changeDayBtn active': 'changeDayBtn'}  value='month'>Місяць</button> */}
                {btns.map((btn) => (
                  <button
                  className={activeBtn == btn.value ? 'changeDayBtn active': 'changeDayBtn'}
                  value = {btn.value}
                  key={btn.id}
                  onClick={()=>changeCurrentDate(btn.value)}
                  >
                  {btn.label}
                  </button>
                ))}
              </div>
            </div>
            <div className='card'>
              <div id="selectActivity">
                  <select id="activity" name="activity"
                  value = {selectedActivity}
                  onChange={(e) => setDatas(e.target.value, e.target.selectedOptions[0].dataset.color)}
                  >
                    <option value ='' disabled>Виберіть активність</option>
                    <option value="sport" data-color='blue'>Спорт</option>
                    <option value="book" data-color='#BA9BFA'>Книжки</option>
                    <option value="programming" data-color='green'>Програмування</option>
                  </select>
                  <button id='addNewActivity' 
                  onClick={() => addActivity({
                    id:cards.at(-1).id+1,
                    title:selectedActivity,
                    time:parseInt(timeInput,10),
                    color:currentAddedColor
                  })}
                  >Додати</button>
                  <input type='text' id='addNewTime' placeholder='Час' onChange={(e) =>setTimeInput(e.target.value)} />{timeInput}
              </div>
                {cards.map((card) => (
              <div className="activityCard" key={card.id}>
                <div id="activities">
                  <div id="activityName">
                    <ul>
                      <li>{card.title}</li>
                    </ul>
                  </div>
                  <div id="activityTime">{card.time}хв</div>
                </div>
                <div id="progressBar">
                  <hr id='progress' style={{backgroundColor:card.color,
                  }}/>
                  <hr id='full'/>
                </div>
              </div>
                    ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )}


export default App

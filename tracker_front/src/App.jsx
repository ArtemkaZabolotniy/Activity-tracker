import './style/style.css'
import { useState, useEffect,useRef } from 'react'
import {format,addDays,addWeeks,addMonths,parseISO,isSameDay,isSameMonth,startOfWeek,endOfWeek,isWithinInterval, startOfQuarter, endOfMinute, previousMonday, isThisWeek, isSameYear
,isSameWeek} from 'date-fns'
import { uk } from 'date-fns/locale'
import { PieChart, Pie, Tooltip, ResponsiveContainer, Legend } from 'recharts'


function App() {
  const [currentAddedColor, setCurrentAddedColor] = useState('blue');
  const [selectedActivity,setSelectedActivity] = useState('sport');
  const [activeBtn,setActiveBtn] = useState('day');

  const [currentDate, setCurrentDate] = useState(new Date());
  const formattedDate = format(currentDate, 'yyyy-MM-dd');
  const today = currentDate.toLocaleDateString('uk-UA', {
    day: 'numeric',
    month: 'long',
  });

  const btns = [
    {
      label:'день',
      value:'day',
      id:1,
    },
    {
      label:'тиждень',
      value:'week',
      id:2,
    },
    {
      label:'місяць',
      value:'month',
      id:3,
    },
  ]
  const [cards, setCards] = useState([
    {
      id:1,
      title:'sport',
      time:120,
      color:'blue',
      date:formattedDate
    },
    {
      id:2,
      title:'programming',
      time:60,
      color:'green',
      date:formattedDate
    }
  ])
  const [timeInput,setTimeInput] = useState('');

  function getHeaderDate() {
    if(activeBtn == 'day') {
      return format(currentDate, 'd MMMM',{locale: uk})
    }
    if(activeBtn =='week') {
      const start = startOfWeek(currentDate,{weekStartsOn:1})
      const end = endOfWeek(currentDate,{weekStartsOn:1})
      return `${format(start,'d MMM',{locale: uk})} - ${format(end,'d MMM',{locale: uk})}`
    }
    else return format(currentDate,'LLLL yyyy',{locale:uk})
  }

  function dateShift(step) {
    if(activeBtn == 'day') {
      setCurrentDate(prev => addDays(prev,step))
    } else if(activeBtn == 'week') {
      setCurrentDate(prev => addWeeks(prev,step))
    } else {
      setCurrentDate(prev => addMonths(prev, step))
    }
  }

  const visibleCards = cards.filter(card => {
    if(activeBtn == 'day') return isSameDay(parseISO(card.date), currentDate)
    if(activeBtn == 'week') {
      return isSameWeek(parseISO(card.date), currentDate,{weekStartsOn:1})
    }
    return isSameMonth(parseISO(card.date), currentDate)
  })

  function addActivity(newActivity) {
    if(newActivity.time <= 0 || isNaN(newActivity.time)) return
    else {
    const doesExist = cards.some((act_card) => act_card.title == newActivity.title && act_card.date === newActivity.date )
    if(doesExist) {
      setCards((prev) =>
        prev.map(item => {
          if(item.title == newActivity.title && item.date === newActivity.date) {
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
  }

  function setDatas(act,col) {
      setSelectedActivity(act);
      setCurrentAddedColor(col);
  }

  const grouped = {};
  for(const card of visibleCards) {
    if(grouped[card.title]) {
      grouped[card.title].time += card.time
    } else {
      grouped[card.title] = {...card}
    }
  }

  const displayCards = Object.values(grouped)

  const chartData = displayCards.map(card =>({
    ...card,
    fill:card.color
  }))
  return (
    <>
      <div id='main'>
        <div id="content">
          <div id="dashboardManagement">
            <div id="currentDate">
              <img src="../assets/arrow_left.svg" alt="" onClick={()=>dateShift(-1)} />
              <span id='date'>Активність за {getHeaderDate()}</span> 
              <img src="../assets/arrow_right.svg" alt="" onClick={()=>dateShift(1)}/>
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
                  onClick={()=>setActiveBtn(btn.value)}
                  >
                  {btn.label}
                  </button>
                ))}
              </div>
                <div id="diagram">
                  {chartData.length === 0 ? (
                    <p style={{ color: 'white', fontSize: 26, textAlign: 'center' }}>
                      За цей період активностей немає
                    </p>
                  ) : (
                    <div style={{ width: '100%', height: 300 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={chartData}
                            dataKey="time"
                            nameKey="title"
                            cx="50%"
                            cy="50%"

                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={4}
                          />
                          <Legend
                          formatter={(value) => 
                            <span style={{color:'white'}}>{value}</span>
                          }
                          />
                          <Tooltip formatter={(value) => `${value} хв`} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  )}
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
                    color:currentAddedColor,
                    date:formattedDate
                  })}
                  >Додати</button>
                  <input type='text' id='addNewTime' placeholder='Час' onChange={(e) =>setTimeInput(e.target.value)} />
              </div>
                {displayCards.map((card) => (
              <div className="activityCard" key={card.title}>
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

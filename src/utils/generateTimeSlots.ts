
function timeToMinutes(time:string):number{
  const [timePart,period]=time.split(" ");
  const [hourString,minuteString]= timePart.split(":");

  let hour=Number(hourString);
  const minute=Number(minuteString);

  if (period === "AM" && hour===12){
    hour=0;
  }
  if(period === "PM" && hour!=12){
    hour+=12;
  }

  return hour * 60 + minute;
}

function minutesToTime(totalMinutes:number):string{
  const hour24=Math.floor(totalMinutes/60);
  const minute=totalMinutes % 60;
  const period= hour24>=12?"PM":"AM";
  let hour12=hour24%12;
  if(hour12===0){
    hour12=12;
  }

  const formattedMinute=minute.toString().padStart(2,"0");
  return `${hour12}:${formattedMinute} ${period}`;
}


export function generateTimeSlots(openingHours:string):string[]{
  const [startTime,endTime]=openingHours.split("-").map(time=>time.trim());
  const startMinutes=timeToMinutes(startTime);
  const endMinutes=timeToMinutes(endTime);

  const slots:string[]=[];

  for(
    let current =startMinutes;
    current < endMinutes;
    current+=60
  ){
    const slotStart=minutesToTime(current);
    const slotEnd=minutesToTime(current+60);

    slots.push(`${slotStart}-${slotEnd}`);
  }
  return slots;
}
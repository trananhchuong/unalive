interface TimeLeft {
  years: number | string;
  months: number | string;
  weeks: number | string;
  days: number | string;
  hours: number | string;
  minutes: number | string;
  seconds: number | string;
}

function calculateTimeLeft(
  birthDate: string | Date,
  lifeExpectancy: number
): TimeLeft {
  const now = new Date();
  const birth = new Date(birthDate);
  const expectedDeath = new Date(
    birth.setFullYear(birth.getFullYear() + lifeExpectancy)
  );

  if (now >= expectedDeath) {
    console.log("You have surpassed the life expectancy!");
    return {
      years: "-",
      months: "-",
      weeks: "-",
      days: "-",
      hours: "-",
      minutes: "-",
      seconds: "-",
    };
  }

  const millisecondsLeft = expectedDeath.getTime() - now.getTime();
  const secondsLeft = Math.floor(millisecondsLeft / 1000);
  const minutesLeft = Math.floor(secondsLeft / 60);
  const hoursLeft = Math.floor(minutesLeft / 60);
  const daysLeft = Math.floor(hoursLeft / 24);
  const weeksLeft = Math.floor(daysLeft / 7);

  // Approximate months and years
  const monthsLeft = Math.floor(daysLeft / 30.44);
  const yearsLeft = Math.floor(monthsLeft / 12);

  return {
    years: yearsLeft,
    months: monthsLeft,
    weeks: weeksLeft,
    days: daysLeft,
    hours: hoursLeft,
    minutes: minutesLeft,
    seconds: secondsLeft,
  };
}

interface TimePercentage {
  years: number;
  months: number;
  weeks: number;
  days: number;
  hours: number;
  minutes: number;
}

function getTimePercentage(): TimePercentage {
  const now = new Date();

  // Year
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const endOfYear = new Date(now.getFullYear() + 1, 0, 1);
  const yearPercentage: number =
    ((now.getTime() - startOfYear.getTime()) /
      (endOfYear.getTime() - startOfYear.getTime())) *
    100;

  // Month
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const monthPercentage: number =
    ((now.getTime() - startOfMonth.getTime()) /
      (endOfMonth.getTime() - startOfMonth.getTime())) *
    100;

  // Week (ISO week: Monday = 0, Sunday = 6)
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 7);
  const weekPercentage: number =
    ((now.getTime() - startOfWeek.getTime()) /
      (endOfWeek.getTime() - startOfWeek.getTime())) *
    100;

  // Day
  const startOfDay = new Date(now);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(startOfDay);
  endOfDay.setDate(startOfDay.getDate() + 1);
  const dayPercentage: number =
    ((now.getTime() - startOfDay.getTime()) /
      (endOfDay.getTime() - startOfDay.getTime())) *
    100;

  // Hour
  const startOfHour = new Date(now);
  startOfHour.setMinutes(0, 0, 0);
  const endOfHour = new Date(startOfHour);
  endOfHour.setHours(startOfHour.getHours() + 1);
  const hourPercentage: number =
    ((now.getTime() - startOfHour.getTime()) /
      (endOfHour.getTime() - startOfHour.getTime())) *
    100;

  // Minute
  const startOfMinute = new Date(now);
  startOfMinute.setSeconds(0, 0);
  const endOfMinute = new Date(startOfMinute);
  endOfMinute.setMinutes(startOfMinute.getMinutes() + 1);
  const minutePercentage: number =
    ((now.getTime() - startOfMinute.getTime()) /
      (endOfMinute.getTime() - startOfMinute.getTime())) *
    100;

  return {
    years: (Number(yearPercentage.toFixed(1)) * 360) / 100,
    months: (Number(monthPercentage.toFixed(1)) * 360) / 100,
    weeks: (Number(weekPercentage.toFixed(1)) * 360) / 100,
    days: (Number(dayPercentage.toFixed(1)) * 360) / 100,
    hours: (Number(hourPercentage.toFixed(1)) * 360) / 100,
    minutes: (Number(minutePercentage.toFixed(1)) * 360) / 100,
  };
}

function getLifePercentageLived(
  birthDate: string | Date,
  lifeExpectancy: number
): string {
  const birth = new Date(birthDate);
  const now = new Date();
  const expectedDeath = new Date(birth);
  expectedDeath.setFullYear(birth.getFullYear() + lifeExpectancy);

  const lifeLived: number = now.getTime() - birth.getTime();
  const totalLife: number = expectedDeath.getTime() - birth.getTime();
  const lifePercentage: number = (lifeLived / totalLife) * 100;
  return lifePercentage.toFixed(1) + "%";
}

export {
  type TimeLeft,
  type TimePercentage,
  calculateTimeLeft,
  getTimePercentage,
  getLifePercentageLived,
};

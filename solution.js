function solution(D) {
  
    const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    
  
    let weekSums = {
        Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0
    };

    
    let count = {
        Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0
    };

  
    for (let date in D) {
        const day = new Date(date);
       
        let weekdayIndex = day.getDay();
        if (weekdayIndex === 0) weekdayIndex = 7;
        const weekdayName = weekdays[weekdayIndex - 1];
        
        weekSums[weekdayName] += D[date];
        count[weekdayName]++;
    }

    
    for (let day of weekdays) {
        if (count[day] > 0) {
            weekSums[day] = weekSums[day];
        } else {
            weekSums[day] = null; 
        }
    }

   
    for (let i = 0; i < weekdays.length; i++) {
        if (weekSums[weekdays[i]] === null) {
            
            let prevIndex = i - 1;
            while (prevIndex >= 0 && weekSums[weekdays[prevIndex]] === null) {
                prevIndex--;
            }

       
            let nextIndex = i + 1;
            while (nextIndex < weekdays.length && weekSums[weekdays[nextIndex]] === null) {
                nextIndex++;
            }

            let prevValue = prevIndex >= 0 ? weekSums[weekdays[prevIndex]] : 0;
            let nextValue = nextIndex < weekdays.length ? weekSums[weekdays[nextIndex]] : prevValue;

           
            weekSums[weekdays[i]] = Math.floor((prevValue + nextValue) / 2);
        }
    }

    return weekSums;
}


const test1 = {
    '2020-01-01': 4,
    '2020-01-02': 4,
    '2020-01-03': 6,
    '2020-01-04': 8,
    '2020-01-05': 2,
    '2020-01-06': -6,
    '2020-01-07': 2,
    '2020-01-08': -2
};

const test2 = {
    '2020-01-01': 6,
    '2020-01-04': 12,
    '2020-01-05': 14,
    '2020-01-06': 2,
    '2020-01-07': 4
};

console.log("Test Case 1:", solution(test1));


console.log("Test Case 2:", solution(test2));


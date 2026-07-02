const dayStart = "07:30" // начало дня
const dayEnd = "17:45" // конец дня;

// const startTime = "07:30", durationMinutes = 15;
// const startTime = "07:15", durationMinutes = 30;
// const startTime = "07:30", durationMinutes = 30;
// const startTime = "11:30", durationMinutes = 60;
// const startTime = "17:00", durationMinutes = 45;
// const startTime = "17:30", durationMinutes = 30;
// const startTime = "18:00", durationMinutes = 15;

function scheduleMeeting(startTime, durationMinutes) {

    function timeToMinutes(timeStr) {
        const [hours, minutes] = timeStr.split(':').map(Number)

        return hours * 60 + minutes
    }

    const dayStartMinutes = timeToMinutes(dayStart)
    const dayEndMinutes = timeToMinutes(dayEnd)
    const startTimeMinutes = timeToMinutes(startTime)
    const endTimeMinutes = startTimeMinutes + durationMinutes;

    return (dayStartMinutes <= startTimeMinutes) && (endTimeMinutes <= dayEndMinutes);
}

// console.log(scheduleMeeting(startTime, durationMinutes));
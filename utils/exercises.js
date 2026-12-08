// Small helpers for working with the exercise list.

// Exercises in one category. 'whole' means every exercise.
export function getCategoryExercises(exercises, categoryId) {
    if (categoryId === 'whole') {
        return exercises;
    }
    return exercises.filter((exercise) => exercise.category.includes(categoryId));
}

// Work time, rest time and video speed of an exercise for a level.
// The saved value lives in `.min`. The allowed range is in constants/exercises.js.
export function getTimes(exercise, intensity) {
    const level = exercise.intensity[intensity];
    return {
        duration: level.duration.min,
        rest: level.restDuration.min,
        speed: level.speed,
    };
}

// About how many minutes a list of exercises takes (work + rest).
export function getTotalMinutes(exercises, intensity) {
    let seconds = 0;
    for (const exercise of exercises) {
        const times = getTimes(exercise, intensity);
        seconds += times.duration + times.rest;
    }
    return Math.round(seconds / 60);
}

// 75 -> "1:15"
export function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const rest = seconds % 60;
    return `${minutes}:${String(rest).padStart(2, '0')}`;
}

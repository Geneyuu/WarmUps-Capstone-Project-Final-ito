// Exercise groups shown on the Home screen.
// The id matches the `category` field in constants/exercises.js ('whole' means every exercise).
export const categories = [
    {
        id: 'whole',
        title: 'Whole Body',
        image: require('@/assets/images/exercises/Overhead Stretch.jpg'),
        description:
            'Get ready to move! These whole body warm-up exercises activate your muscles, loosen your joints, and prepare you for peak basketball performance. Start strong, stay flexible, and reduce your risk of injury.',
    },
    {
        id: 'upper',
        title: 'Upper Body',
        image: require('@/assets/images/exercises/ShoulderRoll.jpg'),
        description: 'Strengthening your shoulders, chest, and arms helps you shoot, pass, and defend more effectively while reducing the risk of injury. Boost your power and mobility on the court.',
    },
    {
        id: 'lower',
        title: 'Lower Body',
        image: require('@/assets/images/exercises/WalkingLunges.jpg'),
        description:
            'These warm-ups improve hip mobility, enhance balance, and activate your quads, hamstrings, and glutes. They prepare you for quick cuts, jumps, and explosive movements on the court.',
    },
    {
        id: 'dynamic',
        title: 'Dynamic',
        image: require('@/assets/images/exercises/Defensive Slides.jpg'),
        description: 'Dynamic warm-up exercises increase mobility, activate key muscle groups, and prepare your body for peak performance on the court.',
    },
];

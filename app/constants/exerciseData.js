export const exercises = [
    {
        id: 'head-turns',
        name: 'Head Turns',
        category: ['upper'],
        description:
            'Slowly turn your head from side to side to improve neck flexibility and mobility. This exercise helps relieve tension in the neck muscles and prepares them for physical activity.',
        intensity: {
            beginner: {
                recommendedRepetition: 'each side',
                recommendedDuration: '',
                duration: { min: 30, max: 35 },
                repetitions: { min: 10, max: 12 },
                restDuration: { min: 40, max: 50 },
                speed: 1.3,
            },
            intermediate: {
                recommendedRepetition: 'each side',
                recommendedDuration: '',
                duration: { min: 35, max: 40 },
                repetitions: { min: 15, max: 20 },
                restDuration: { min: 25, max: 30 },
                speed: 1.5,
            },
            advanced: {
                recommendedRepetition: 'each side',
                recommendedDuration: '',
                duration: { min: 40, max: 50 },
                repetitions: { min: 20, max: 25 },
                restDuration: { min: 10, max: 15 },
                speed: 2,
            },
        },
    },
    {
        id: 'overhead-stretch',
        name: 'Overhead Stretch',
        category: ['upper'],

        description:
            'Reach both arms overhead and stretch upward to elongate your spine and engage your core muscles. This stretch improves posture and helps relieve tension in your upper back and shoulders.',
        intensity: {
            beginner: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 20, max: 25 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 40, max: 50 },
            },
            intermediate: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 10, max: 15 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 25, max: 30 },
            },
            advanced: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 20, max: 25 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 10, max: 15 },
            },
        },
    },
    {
        id: 'shoulder-rolls',
        name: 'Shoulder Rolls',
        category: ['upper'],
        description:
            'Roll your shoulders in circular motions to loosen up the shoulder joints and improve range of motion. This exercise helps reduce stiffness and prepares your upper body for more intense movements.',
        intensity: {
            beginner: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 15, max: 20 },
                repetitions: { min: 8, max: 13 },
                restDuration: { min: 40, max: 50 },
            },
            intermediate: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 20, max: 25 },
                repetitions: { min: 13, max: 18 },
                restDuration: { min: 25, max: 30 },
            },
            advanced: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 25, max: 30 },
                repetitions: { min: 12, max: 15 },
                restDuration: { min: 10, max: 15 },
            },
        },
    },

    {
        id: 'arm-circles',
        name: 'Arm Circles',
        category: ['upper'],

        description:
            'Extend your arms and make controlled circular motions to warm up your shoulder joints and improve flexibility. This exercise increases blood flow to your arms and shoulders while enhancing coordination.',
        intensity: {
            beginner: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 20, max: 25 },
                repetitions: { min: 10, max: 15 },
                restDuration: { min: 40, max: 50 },
            },
            intermediate: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 25, max: 30 },
                repetitions: { min: 15, max: 20 },
                restDuration: { min: 25, max: 30 },
            },
            advanced: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 30, max: 35 },
                repetitions: { min: 20, max: 25 },
                restDuration: { min: 10, max: 15 },
            },
        },
    },
    {
        id: 'side-stretches',
        name: 'Side Stretches',
        category: ['upper'],
        description:
            'Gently lean from side to side to stretch your oblique muscles and improve lateral flexibility. This movement helps create balance in your core muscles and enhances overall torso mobility.',
        intensity: {
            beginner: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 20, max: 25 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 40, max: 50 },
            },
            intermediate: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 30, max: 35 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 25, max: 30 },
            },
            advanced: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 40, max: 45 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 10, max: 15 },
            },
        },
    },
    {
        id: 'hip-rotation',
        name: 'Hip Rotation',
        category: ['lower'],
        description:
            'Rotate your hips in circular motions to increase mobility in your hip joints and loosen tight muscles. This exercise is excellent for warming up before lower body workouts or sports activities.',
        intensity: {
            beginner: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 10, max: 15 },
                repetitions: { min: 5, max: 10 },
                restDuration: { min: 40, max: 50 },
            },
            intermediate: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 15, max: 20 },
                repetitions: { min: 10, max: 15 },
                restDuration: { min: 25, max: 30 },
            },
            advanced: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 20, max: 25 },
                repetitions: { min: 15, max: 25 },
                restDuration: { min: 10, max: 15 },
            },
        },
    },
    {
        id: 'knee-hugs',
        name: 'Knee Hugs',
        category: ['lower'],
        description:
            'Bring one knee at a time to your chest while standing to stretch your glutes and lower back muscles. This dynamic stretch improves hip mobility and helps prevent lower back stiffness.',
        intensity: {
            beginner: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 20, max: 25 },
                repetitions: { min: 5, max: 10 },
                restDuration: { min: 40, max: 50 },
            },
            intermediate: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 25, max: 30 },
                repetitions: { min: 10, max: 15 },
                restDuration: { min: 25, max: 30 },
            },
            advanced: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 30, max: 35 },
                repetitions: { min: 15, max: 25 },
                restDuration: { min: 10, max: 15 },
            },
        },
    },
    {
        id: 'butt-kicks',
        name: 'Butt Kicks',
        category: ['dynamic'],
        description:
            'Jog in place while kicking your heels up toward your glutes to warm up your hamstrings and activate your leg muscles. This cardio exercise also helps improve your running form and leg coordination.',
        intensity: {
            beginner: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 20, max: 25 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 40, max: 50 },
            },
            intermediate: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 25, max: 30 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 25, max: 30 },
            },
            advanced: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 30, max: 45 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 10, max: 15 },
            },
        },
    },
    {
        id: 'walking-high-knees',
        name: 'Walking High Knees',
        category: ['dynamic'],
        description:
            'Walk forward while lifting your knees high to engage your hip flexors and core muscles. This exercise improves balance, coordination, and prepares your body for more intense lower body movements.',
        intensity: {
            beginner: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 20, max: 25 },
                repetitions: { min: 10, max: 15 },
                restDuration: { min: 40, max: 50 },
            },
            intermediate: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 25, max: 30 },
                repetitions: { min: 15, max: 20 },
                restDuration: { min: 25, max: 30 },
            },
            advanced: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 30, max: 35 },
                repetitions: { min: 20, max: 25 },
                restDuration: { min: 10, max: 15 },
            },
        },
    },
    {
        id: 'jogging',
        name: 'Jogging',
        category: ['dynamic'],
        description:
            'Perform light jogging in place or around an area to elevate your heart rate and warm up your entire body. This cardiovascular exercise prepares your muscles and joints for more strenuous activity while improving circulation.',
        intensity: {
            beginner: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 30, max: 60 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 40, max: 50 },
            },
            intermediate: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 60, max: 90 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 25, max: 30 },
            },
            advanced: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 90, max: 180 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 10, max: 15 },
            },
        },
    },
    {
        id: 'lunges',
        name: 'Lunges',
        category: ['lower'],
        description:
            'Step forward and lower your hips until both knees are bent at about 90-degree angles to strengthen your legs and glutes. This compound exercise improves lower body strength, balance, and functional movement patterns.',
        intensity: {
            beginner: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 30, max: 35 },
                repetitions: { min: 10, max: 15 },
                restDuration: { min: 40, max: 50 },
            },
            intermediate: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 35, max: 40 },
                repetitions: { min: 15, max: 20 },
                restDuration: { min: 25, max: 30 },
            },
            advanced: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 40, max: 45 },
                repetitions: { min: 20, max: 25 },
                restDuration: { min: 15, max: 20 },
            },
        },
    },
    {
        id: 'squat',
        name: 'Squat',
        category: ['lower'],
        description:
            'Lower your body by bending your knees and pushing your hips back as if sitting in a chair, then return to standing position. This fundamental exercise builds leg strength, improves mobility, and engages your core muscles for stability.',
        intensity: {
            beginner: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 30, max: 35 },
                repetitions: { min: 10, max: 15 },
                restDuration: { min: 40, max: 50 },
            },
            intermediate: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 35, max: 40 },
                repetitions: { min: 15, max: 20 },
                restDuration: { min: 25, max: 30 },
            },
            advanced: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 40, max: 45 },
                repetitions: { min: 20, max: 25 },
                restDuration: { min: 10, max: 20 },
            },
        },
    },
    {
        id: 'toe-touches',
        name: 'Toe Touches',
        category: ['upper'],
        description:
            'Bend forward at the waist and reach toward your toes to stretch your hamstrings and lower back. This exercise improves flexibility in your posterior chain and helps prevent injuries.',
        intensity: {
            beginner: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 20, max: 25 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 40, max: 50 },
            },
            intermediate: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 25, max: 30 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 25, max: 30 },
            },
            advanced: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 30, max: 35 },
                repetitions: { min: 15, max: 20 },
                restDuration: { min: 10, max: 15 },
            },
        },
    },
    {
        id: 'jumping-jacks',
        name: 'Jumping Jacks',
        category: ['dynamic'],
        description:
            'Jump while spreading your legs and raising your arms overhead, then return to starting position. This full-body exercise increases heart rate and improves coordination while warming up multiple muscle groups.',
        intensity: {
            beginner: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 25, max: 30 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 40, max: 50 },
            },
            intermediate: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 30, max: 35 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 25, max: 30 },
            },
            advanced: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 35, max: 45 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 15, max: 25 },
            },
        },
    },
    {
        id: 'defensive-slides',
        name: 'Defensive Slides',
        category: ['dynamic'],
        description:
            'Move laterally in a defensive stance, keeping your knees bent and weight low. This basketball-inspired exercise improves lateral quickness, leg strength, and defensive movement patterns.',
        intensity: {
            beginner: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 20, max: 25 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 40, max: 50 },
            },
            intermediate: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 25, max: 30 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 20, max: 25 },
            },
            advanced: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 30, max: 45 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 15, max: 20 },
            },
        },
    },
    {
        id: 'jump-squat',
        name: 'Jump Squat',
        category: ['dynamic'],
        description:
            'Perform a squat and then explosively jump upward, landing softly back into squat position. This plyometric exercise builds power in your lower body while improving cardiovascular endurance.',
        intensity: {
            beginner: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 20, max: 25 },
                repetitions: { min: 8, max: 10 },
                restDuration: { min: 40, max: 50 },
            },
            intermediate: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 25, max: 30 },
                repetitions: { min: 10, max: 15 },
                restDuration: { min: 25, max: 30 },
            },
            advanced: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 30, max: 35 },
                repetitions: { min: 15, max: 20 },
                restDuration: { min: 15, max: 25 },
            },
        },
    },
    {
        id: 'walking-lunges',
        name: 'Walking Lunges',
        category: ['lower'],
        description:
            'Step forward into a lunge, then bring your back leg forward to lunge with the opposite leg, walking forward continuously. This dynamic variation of lunges improves balance, coordination, and leg strength.',
        intensity: {
            beginner: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 30, max: 35 },
                repetitions: { min: 10, max: 15 },
                restDuration: { min: 40, max: 50 },
            },
            intermediate: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 35, max: 40 },
                repetitions: { min: 15, max: 20 },
                restDuration: { min: 25, max: 30 },
            },
            advanced: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 40, max: 45 },
                repetitions: { min: 20, max: 25 },
                restDuration: { min: 10, max: 15 },
            },
        },
    },
    {
        id: 'carioca',
        name: 'Carioca',
        category: ['dynamic'],
        description:
            'Move laterally by crossing one foot in front and then behind the other in a grapevine pattern. This agility drill improves hip mobility, coordination, and lateral movement skills.',
        intensity: {
            beginner: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 20, max: 25 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 40, max: 50 },
            },
            intermediate: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 25, max: 30 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 25, max: 30 },
            },
            advanced: {
                recommendedRepetition: '',
                recommendedDuration: 'hold',
                duration: { min: 30, max: 35 },
                repetitions: { min: 0, max: 0 },
                restDuration: { min: 15, max: 25 },
            },
        },
    },
];
//test
//test
//test
//test
//asim

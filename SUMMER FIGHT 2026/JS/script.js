const trainingData = {
    mm: {
        "training-1": {
            title: "ALLENAMENTO 1",
            subtitle: "FORZA",
            exercises: [
                {
                    id: "warmup-1",
                    name: "Riscaldamento",
                    type: "time",
                    series: 1,
                    duration: 300,
                    recovery: 0
                },
                {
                    id: "warmup-2",
                    name: "Corda",
                    type: "time",
                    series: 1,
                    duration: 120,
                    recovery: 0
                },
                {
                    id: "warmup-3",
                    name: "Shadowboxing",
                    type: "time",
                    series: 1,
                    duration: 180,
                    recovery: 0
                },
                {
                    id: "trazioni",
                    name: "Trazioni",
                    type: "reps",
                    series: 3,
                    repetitions: 5,
                    recovery: 90
                },
                {
                    id: "rematore",
                    name: "Rematore manubrio singolo per lato",
                    type: "reps",
                    series: 3,
                    repetitions: 15,
                    recovery: 90
                },
                {
                    id: "piegamenti-1",
                    name: "10 piegamenti (2 giri)",
                    type: "reps",
                    series: 2,
                    repetitions: 10,
                    recovery: 20
                },
                {
                    id: "piegamenti-2",
                    name: "8 piegamenti sui pugni (2 giri)",
                    type: "reps",
                    series: 2,
                    repetitions: 8,
                    recovery: 20
                },
                {
                    id: "piegamenti-3",
                    name: "3 piegamenti con applauso (2 giri)",
                    type: "reps",
                    series: 2,
                    repetitions: 3,
                    recovery: 40
                },
                {
                    id: "panca",
                    name: "Panca piana (pesante)",
                    type: "reps",
                    series: 3,
                    repetitions: 5,
                    recovery: 90
                },
                {
                    id: "military",
                    name: "Military press (pesante)",
                    type: "reps",
                    series: 3,
                    repetitions: 5,
                    recovery: 90
                },
                {
                    id: "alzate",
                    name: "Alzate laterali",
                    type: "reps",
                    series: 3,
                    repetitions: 10,
                    recovery: 90
                },
                {
                    id: "skullcrusher",
                    name: "Skullcrusher",
                    type: "reps",
                    series: 2,
                    repetitions: 10,
                    recovery: 90
                },
                {
                    id: "jab-cross",
                    name: "Jab-cross con manubri 2 kg",
                    type: "time",
                    series: 2,
                    duration: 20,
                    recovery: 10
                },
                {
                    id: "leg-raise",
                    name: "Leg raise",
                    type: "reps",
                    series: 3,
                    repetitions: 20,
                    recovery: 45
                },
                {
                    id: "crunch",
                    name: "Crunch",
                    type: "reps",
                    series: 2,
                    repetitions: 50,
                    recovery: 120
                },
                {
                    id: "russian-twist",
                    name: "Russian twist con palla medica",
                    type: "reps",
                    series: 3,
                    repetitions: 20,
                    recovery: 60
                },
                {
                    id: "neck-curl",
                    name: "Neck curl",
                    type: "reps",
                    series: 1,
                    repetitions: 15,
                    recovery: 0
                },
                {
                    id: "side-neck-curl",
                    name: "Side neck curl per lato",
                    type: "reps",
                    series: 1,
                    repetitions: 15,
                    recovery: 0
                },
                {
                    id: "reverse-neck-curl",
                    name: "Neck curl inverso",
                    type: "reps",
                    series: 1,
                    repetitions: 15,
                    recovery: 0
                },
                {
                    id: "rotazioni",
                    name: "Rotazioni",
                    type: "reps",
                    series: 2,
                    repetitions: 20,
                    recovery: 0
                },
                {
                    id: "russian-twist-in-piedi",
                    name: "Russian twist in piedi",
                    type: "reps",
                    series: 2,
                    repetitions: 15,
                    recovery: 0
                },
                {
                    id: "sacco-potenza",
                    name: "Sacco – potenza controllata",
                    type: "reps",
                    series: 3,
                    repetitions: 10,
                    recovery: 10
                },
                {
                    id: "sacco-combinazioni",
                    name: "Sacco – combinazioni libere",
                    type: "time",
                    series: 1,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "sacco-ganci",
                    name: "Sacco – ganci al corpo",
                    type: "time",
                    series: 1,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "sacco-cross",
                    name: "Sacco – cross potenti",
                    type: "time",
                    series: 1,
                    duration: 60,
                    recovery: 0
                }
            ]
        },
        "training-2": {
            title: "ALLENAMENTO 2",
            subtitle: "VELOCITÀ E RESISTENZA",
            exercises: [
                {
                    id: "warmup-1",
                    name: "Riscaldamento",
                    type: "time",
                    series: 1,
                    duration: 300,
                    recovery: 0
                },
                {
                    id: "warmup-2",
                    name: "Corda",
                    type: "time",
                    series: 1,
                    duration: 120,
                    recovery: 0
                },
                {
                    id: "warmup-3",
                    name: "Shadowboxing",
                    type: "time",
                    series: 1,
                    duration: 180,
                    recovery: 0
                },
                {
                    id: "jumping-jacks",
                    name: "Jumping jacks",
                    type: "time",
                    series: 2,
                    duration: 20,
                    recovery: 10
                },
                {
                    id: "skip-alti",
                    name: "Skip alti",
                    type: "time",
                    series: 2,
                    duration: 20,
                    recovery: 10
                },
                {
                    id: "mountain-climbers",
                    name: "Mountain climbers",
                    type: "time",
                    series: 2,
                    duration: 20,
                    recovery: 10
                },
                {
                    id: "burpees",
                    name: "Burpees",
                    type: "time",
                    series: 2,
                    duration: 20,
                    recovery: 120
                },
                {
                    id: "curl-ez",
                    name: "Curl EZ bar",
                    type: "reps",
                    series: 3,
                    repetitions: 10,
                    recovery: 90
                },
                {
                    id: "estensioni-tricipiti",
                    name: "Estensioni tricipiti",
                    type: "reps",
                    series: 3,
                    repetitions: 10,
                    recovery: 90
                },
                {
                    id: "affondi-salto",
                    name: "Affondi a salto alternato",
                    type: "time",
                    series: 3,
                    duration: 20,
                    recovery: 60
                },
                {
                    id: "squat",
                    name: "Squat",
                    type: "reps",
                    series: 3,
                    repetitions: 5,
                    recovery: 120
                },
                {
                    id: "shuffle",
                    name: "Shuffle",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "v-steps",
                    name: "V-steps",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "senegal",
                    name: "Senegal",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "in-out",
                    name: "In & Out",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "shuffle-x",
                    name: "Shuffle a X",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "side-to-side",
                    name: "Side to side lateral shift",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "shuffle-pugni",
                    name: "Shuffle con pugni",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "side-montante",
                    name: "Side to side + montante",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "avanti-jab-cross",
                    name: "Avanti/indietro + jab-cross",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "specchio-schivate",
                    name: "Specchio – schivate",
                    type: "time",
                    series: 1,
                    duration: 300,
                    recovery: 0
                },
                {
                    id: "palline-tennis",
                    name: "Palline da tennis",
                    type: "time",
                    series: 1,
                    duration: 180,
                    recovery: 0
                },
                {
                    id: "schivate-ring",
                    name: "Schivate sul ring",
                    type: "time",
                    series: 1,
                    duration: 240,
                    recovery: 0
                },
                {
                    id: "sacco-jab",
                    name: "Sacco – jab velocissimi",
                    type: "time",
                    series: 3,
                    duration: 20,
                    recovery: 40
                },
                {
                    id: "sacco-1-2",
                    name: "Sacco – 1-2 velocissimi",
                    type: "time",
                    series: 3,
                    duration: 20,
                    recovery: 40
                },
                {
                    id: "sacco-ganci-rapidi",
                    name: "Sacco – ganci corti rapidi",
                    type: "time",
                    series: 3,
                    duration: 20,
                    recovery: 40
                },
                {
                    id: "sacco-combinazioni-veloci",
                    name: "Sacco – combinazioni libere veloci",
                    type: "time",
                    series: 3,
                    duration: 20,
                    recovery: 40
                }
            ]
        },
        "training-3": {
            title: "ALLENAMENTO 3",
            subtitle: "TECNICA",
            exercises: [
                {
                    id: "warmup-1",
                    name: "Riscaldamento",
                    type: "time",
                    series: 1,
                    duration: 300,
                    recovery: 0
                },
                {
                    id: "warmup-2",
                    name: "Corda",
                    type: "time",
                    series: 1,
                    duration: 120,
                    recovery: 0
                },
                {
                    id: "warmup-3",
                    name: "Shadowboxing",
                    type: "time",
                    series: 1,
                    duration: 180,
                    recovery: 0
                },
                {
                    id: "pallina-ascella",
                    name: "Pallina sotto l'ascella – gomiti chiusi",
                    type: "time",
                    series: 2,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "palline-tennis-jab",
                    name: "Palline da tennis – velocità del jab",
                    type: "time",
                    series: 3,
                    duration: 30,
                    recovery: 0
                },
                {
                    id: "pugni-schivate",
                    name: "Pugni + schivate insieme (guanti sparring)",
                    type: "time",
                    series: 1,
                    duration: 240,
                    recovery: 0
                },
                {
                    id: "l-steps-retro",
                    name: "L-steps – passo indietro",
                    type: "time",
                    series: 2,
                    duration: 35,
                    recovery: 0
                },
                {
                    id: "l-steps-laterale",
                    name: "L-steps – passo laterale",
                    type: "time",
                    series: 2,
                    duration: 35,
                    recovery: 0
                },
                {
                    id: "z-steps",
                    name: "Z-steps",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 0
                },
                {
                    id: "diamond-steps",
                    name: "Diamond steps",
                    type: "time",
                    series: 2,
                    duration: 35,
                    recovery: 0
                },
                {
                    id: "pivot-destro",
                    name: "Pivot training destro",
                    type: "time",
                    series: 2,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "pivot-sinistro",
                    name: "Pivot training sinistro",
                    type: "time",
                    series: 2,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "sacco-combo-1",
                    name: "Sacco – combinazioni tecniche 1",
                    type: "time",
                    series: 1,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "sacco-combo-2",
                    name: "Sacco – combinazioni tecniche 2",
                    type: "time",
                    series: 1,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "sacco-combo-3",
                    name: "Sacco – combinazioni tecniche 3",
                    type: "time",
                    series: 1,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "sacco-combo-4",
                    name: "Sacco – combinazioni tecniche 4",
                    type: "time",
                    series: 1,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "sparring",
                    name: "Sparring libero leggero",
                    type: "time",
                    series: 1,
                    duration: 240,
                    recovery: 0
                }
            ]
        }
    },
    sm: {
        "training-1": {
            title: "ALLENAMENTO 1",
            subtitle: "FORZA",
            exercises: [
                {
                    id: "warmup-1",
                    name: "Riscaldamento",
                    type: "time",
                    series: 1,
                    duration: 300,
                    recovery: 0
                },
                {
                    id: "warmup-2",
                    name: "Corda",
                    type: "time",
                    series: 1,
                    duration: 120,
                    recovery: 0
                },
                {
                    id: "warmup-3",
                    name: "Shadowboxing",
                    type: "time",
                    series: 1,
                    duration: 180,
                    recovery: 0
                },
                {
                    id: "jab-cross-1",
                    name: "Jab-cross con manubri 2 kg",
                    type: "time",
                    series: 2,
                    duration: 20,
                    recovery: 10
                },
                {
                    id: "rotazioni",
                    name: "Rotazioni",
                    type: "reps",
                    series: 2,
                    repetitions: 20,
                    recovery: 0
                },
                {
                    id: "russian-twist-in-piedi",
                    name: "Russian twist in piedi",
                    type: "reps",
                    series: 2,
                    repetitions: 15,
                    recovery: 0
                },
                {
                    id: "sacco-potenza",
                    name: "Sacco – potenza controllata",
                    type: "reps",
                    series: 3,
                    repetitions: 10,
                    recovery: 10
                },
                {
                    id: "sacco-combinazioni",
                    name: "Sacco – combinazioni libere",
                    type: "time",
                    series: 1,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "sacco-ganci",
                    name: "Sacco – ganci al corpo",
                    type: "time",
                    series: 1,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "sacco-cross",
                    name: "Sacco – cross potenti",
                    type: "time",
                    series: 1,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "sparring",
                    name: "Sparring libero sul ring (leggero)",
                    type: "time",
                    series: 1,
                    duration: 240,
                    recovery: 0
                }
            ]
        },
        "training-2": {
            title: "ALLENAMENTO 2",
            subtitle: "VELOCITÀ E RESISTENZA",
            exercises: [
                {
                    id: "warmup-1",
                    name: "Riscaldamento",
                    type: "time",
                    series: 1,
                    duration: 300,
                    recovery: 0
                },
                {
                    id: "warmup-2",
                    name: "Corda",
                    type: "time",
                    series: 1,
                    duration: 120,
                    recovery: 0
                },
                {
                    id: "warmup-3",
                    name: "Shadowboxing",
                    type: "time",
                    series: 1,
                    duration: 180,
                    recovery: 0
                },
                {
                    id: "jumping-jacks",
                    name: "Jumping jacks",
                    type: "time",
                    series: 2,
                    duration: 20,
                    recovery: 10
                },
                {
                    id: "skip-alti",
                    name: "Skip alti",
                    type: "time",
                    series: 2,
                    duration: 20,
                    recovery: 10
                },
                {
                    id: "mountain-climbers",
                    name: "Mountain climbers",
                    type: "time",
                    series: 2,
                    duration: 20,
                    recovery: 10
                },
                {
                    id: "burpees",
                    name: "Burpees",
                    type: "time",
                    series: 2,
                    duration: 20,
                    recovery: 10
                },
                {
                    id: "curl-ez",
                    name: "Curl EZ bar",
                    type: "reps",
                    series: 3,
                    repetitions: 10,
                    recovery: 90
                },
                {
                    id: "estensioni-tricipiti",
                    name: "Estensioni tricipiti",
                    type: "reps",
                    series: 3,
                    repetitions: 10,
                    recovery: 90
                },
                {
                    id: "affondi-salto",
                    name: "Affondi a salto alternato",
                    type: "time",
                    series: 3,
                    duration: 20,
                    recovery: 60
                },
                {
                    id: "squat",
                    name: "Squat",
                    type: "reps",
                    series: 3,
                    repetitions: 5,
                    recovery: 120
                },
                {
                    id: "shuffle",
                    name: "Shuffle",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "v-steps",
                    name: "V-steps",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "senegal",
                    name: "Senegal",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "in-out",
                    name: "In & Out",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "shuffle-x",
                    name: "Shuffle a X",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "side-to-side",
                    name: "Side to side lateral shift",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "shuffle-pugni",
                    name: "Shuffle con pugni",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "side-montante",
                    name: "Side to side + montante",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "avanti-jab-cross",
                    name: "Avanti/indietro + jab-cross",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 20
                },
                {
                    id: "specchio-schivate",
                    name: "Specchio – schivate",
                    type: "time",
                    series: 1,
                    duration: 300,
                    recovery: 0
                },
                {
                    id: "palline-tennis",
                    name: "Palline da tennis",
                    type: "time",
                    series: 1,
                    duration: 180,
                    recovery: 0
                },
                {
                    id: "schivate-ring",
                    name: "Schivate sul ring",
                    type: "time",
                    series: 1,
                    duration: 240,
                    recovery: 0
                },
                {
                    id: "sacco-jab",
                    name: "Sacco – jab velocissimi",
                    type: "time",
                    series: 3,
                    duration: 20,
                    recovery: 40
                },
                {
                    id: "sacco-1-2",
                    name: "Sacco – 1-2 velocissimi",
                    type: "time",
                    series: 3,
                    duration: 20,
                    recovery: 40
                },
                {
                    id: "sacco-ganci-rapidi",
                    name: "Sacco – ganci corti rapidi",
                    type: "time",
                    series: 3,
                    duration: 20,
                    recovery: 40
                },
                {
                    id: "sacco-combinazioni-veloci",
                    name: "Sacco – combinazioni libere veloci",
                    type: "time",
                    series: 3,
                    duration: 20,
                    recovery: 40
                },
                {
                    id: "sparring",
                    name: "Sparring libero sul ring (leggero)",
                    type: "time",
                    series: 1,
                    duration: 240,
                    recovery: 0
                }
            ]
        },
        "training-3": {
            title: "ALLENAMENTO 3",
            subtitle: "TECNICA",
            exercises: [
                {
                    id: "warmup-1",
                    name: "Riscaldamento",
                    type: "time",
                    series: 1,
                    duration: 300,
                    recovery: 0
                },
                {
                    id: "warmup-2",
                    name: "Corda",
                    type: "time",
                    series: 1,
                    duration: 120,
                    recovery: 0
                },
                {
                    id: "warmup-3",
                    name: "Shadowboxing",
                    type: "time",
                    series: 1,
                    duration: 180,
                    recovery: 0
                },
                {
                    id: "pallina-ascella",
                    name: "Pallina sotto l'ascella – gomiti chiusi",
                    type: "time",
                    series: 2,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "palline-tennis-jab",
                    name: "Palline da tennis – velocità del jab",
                    type: "time",
                    series: 3,
                    duration: 30,
                    recovery: 0
                },
                {
                    id: "pugni-schivate",
                    name: "Pugni + schivate insieme (guanti sparring)",
                    type: "time",
                    series: 1,
                    duration: 240,
                    recovery: 0
                },
                {
                    id: "l-steps-retro",
                    name: "L-steps – passo indietro",
                    type: "time",
                    series: 2,
                    duration: 35,
                    recovery: 0
                },
                {
                    id: "l-steps-laterale",
                    name: "L-steps – passo laterale",
                    type: "time",
                    series: 2,
                    duration: 35,
                    recovery: 0
                },
                {
                    id: "z-steps",
                    name: "Z-steps",
                    type: "time",
                    series: 2,
                    duration: 30,
                    recovery: 0
                },
                {
                    id: "diamond-steps",
                    name: "Diamond steps",
                    type: "time",
                    series: 2,
                    duration: 35,
                    recovery: 0
                },
                {
                    id: "pivot-destro",
                    name: "Pivot training destro",
                    type: "time",
                    series: 2,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "pivot-sinistro",
                    name: "Pivot training sinistro",
                    type: "time",
                    series: 2,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "sacco-combo-1",
                    name: "Sacco – combinazioni tecniche 1",
                    type: "time",
                    series: 1,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "sacco-combo-2",
                    name: "Sacco – combinazioni tecniche 2",
                    type: "time",
                    series: 1,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "sacco-combo-3",
                    name: "Sacco – combinazioni tecniche 3",
                    type: "time",
                    series: 1,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "sacco-combo-4",
                    name: "Sacco – combinazioni tecniche 4",
                    type: "time",
                    series: 1,
                    duration: 60,
                    recovery: 0
                },
                {
                    id: "sparring",
                    name: "Sparring libero leggero",
                    type: "time",
                    series: 1,
                    duration: 240,
                    recovery: 0
                }
            ]
        }
    }
};

function getTrainingQuery() {
    const params = new URLSearchParams(window.location.search);
    return {
        id: params.get("id") || "training-1",
        plan: params.get("plan") || "mm"
    };
}

function formatTime(seconds) {
    const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    return `${mins}:${secs}`;
}

let notificationSound = null;

function playBell() {
    if (!notificationSound) {
        const soundUrl = new URL("../AUDIO/boxBell.mp3", window.location.href);
        notificationSound = new Audio(soundUrl.href);
        notificationSound.preload = "auto";
    }

    notificationSound.currentTime = 0;
    notificationSound.play().catch(() => {
        // Ignore autoplay blocking errors.
    });
}

function startCountdown(button) {
    const duration = Number(button.dataset.duration);
    const originalText = formatTime(duration);
    const isRunning = button.dataset.running === "true";

    if (isRunning) {
        clearInterval(button._countdownInterval);
        button.dataset.running = "false";
        button.disabled = false;
        button.textContent = originalText;
        return;
    }

    if (button.textContent === "FINITO") {
        button.textContent = originalText;
        return;
    }

    button.dataset.running = "true";
    button.disabled = false;

    let remaining = duration;
    button.textContent = originalText;

    button._countdownInterval = setInterval(() => {
        remaining -= 1;
        button.textContent = formatTime(remaining);

        if (remaining <= 0) {
            clearInterval(button._countdownInterval);
            button.textContent = "FINITO";
            button.dataset.running = "false";
            playBell();
        }
    }, 1000);
}

function toggleRecovery(button) {
    const isActive = button.dataset.active === "true";
    const recoverySeconds = Number(button.dataset.recovery);
    const icon = button.querySelector(".check-icon");
    const timer = button.closest("tr").querySelector(".recovery-timer");

    if (isActive) {
        button.dataset.active = "false";
        icon.classList.remove("text-success");
        icon.classList.add("text-secondary");
        timer.textContent = "";
        timer.classList.remove("active");
        clearInterval(button._recoveryInterval);
        return;
    }

    button.dataset.active = "true";
    icon.classList.remove("text-secondary");
    icon.classList.add("text-success");

    let remaining = recoverySeconds;
    timer.textContent = `Recupero ${formatTime(remaining)}`;
    timer.classList.add("active");

    button._recoveryInterval = setInterval(() => {
        remaining -= 1;

        if (remaining <= 0) {
            clearInterval(button._recoveryInterval);
            timer.textContent = "Recupero finito";
            playBell();
            return;
        }

        timer.textContent = `Recupero ${formatTime(remaining)}`;
    }, 1000);
}

function buildExerciseTable(exercise) {
    const rows = [];

    for (let i = 1; i <= exercise.series; i += 1) {
        const executionCell = exercise.type === "time"
            ? `<button type="button" class="btn btn-outline-warning btn-sm timer-btn" data-duration="${exercise.duration}">AVVIA</button>`
            : `<span class="text-light">${exercise.repetitions} rip.</span>`;

        rows.push(`
            <tr>
                <td class="fw-bold">${i}</td>
                <td>${executionCell}</td>
                <td>
                    <button type="button" class="check-btn btn btn-link p-0" data-recovery="${exercise.recovery}">
                        <i class="bi bi-check-circle check-icon"></i>
                    </button>
                    <span class="recovery-timer ms-2"></span>
                </td>
            </tr>
        `);
    }

    return `
        <div class="training-card p-4 mb-4">
            <h3 class="tecno text-aur mb-3">${exercise.name}</h3>
            <div class="table-responsive">
                <table class="table table-dark table-striped align-middle training-table">
                    <thead>
                        <tr>
                            <th scope="col">Serie</th>
                            <th scope="col">Esecuzione</th>
                            <th scope="col">Recupero</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function getProfileData(id) {
    const profiles = {
        marco: {
            photo: "../IMG/marcoLandi.png",
            nome: "Marco",
            cognome: "Landi",
            nascita: "29 aprile 2008",
            nazionalita: "italiano",
            peso: "94 kg",
            altezza: "172 cm",
            song: "../AUDIO/marcoSong.mp3",
            incontri: 0,
            vittoriePunti: 0,
            vittorieKO: 0,
            pareggi: 0,
            sconfittePunti: 0,
            sconfitteKO: 0
        },
        matteo: {
            photo: "../IMG/matteNata.png",
            nome: "Matteo",
            cognome: "Natalini",
            nascita: "20 settembre 2007",
            nazionalita: "italiano",
            peso: "56 kg",
            altezza: "176 cm",
            song: "../AUDIO/matteSong.mp3",
            incontri: 0,
            vittoriePunti: 0,
            vittorieKO: 0,
            pareggi: 0,
            sconfittePunti: 0,
            sconfitteKO: 0
        },
        samuele: {
            photo: "../IMG/samuBira.png",
            nome: "Samuele",
            cognome: "Bira",
            nascita: "23 ottobre 2008",
            nazionalita: "italiano e rumeno",
            peso: "89 kg",
            altezza: "186 cm",
            song: "../AUDIO/samuSong.mp3",
            incontri: 0,
            vittoriePunti: 0,
            vittorieKO: 0,
            pareggi: 0,
            sconfittePunti: 0,
            sconfitteKO: 0
        },
        yuri: {
            photo: "../IMG/yuriBiagio.png",
            nome: "Yuri",
            cognome: "Biagiotti",
            nascita: "6 dicembre 2007",
            nazionalita: "italiano e francese",
            peso: "67 kg",
            altezza: "178 cm",
            song: "../AUDIO/yuriSong.mp3",
            incontri: 0,
            vittoriePunti: 0,
            vittorieKO: 0,
            pareggi: 0,
            sconfittePunti: 0,
            sconfitteKO: 0
        }
    };

    return profiles[id] || null;
}

function renderProfile() {
    const container = document.getElementById("profile-container");
    if (!container) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || "";
    const profile = getProfileData(id);

    if (!profile) {
        container.innerHTML = `
            <div class="alert alert-warning text-dark" role="alert">
                Profilo non trovato.
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="bg-dark rounded-4 border border-warning-subtle p-4">
            <h2 class="tecno text-aur mb-4">Profilo di ${profile.nome} ${profile.cognome}</h2>
            <div class="row align-items-center mb-4">
                <div class="col-md-4 text-center mb-3 mb-md-0">
                    <img src="${profile.photo}" alt="Foto di ${profile.nome} ${profile.cognome}" class="img-fluid rounded shadow-sm" />
                </div>
                <div class="col-md-8">
                    <table class="table table-dark table-borderless text-light mb-0">
                        <tbody>
                            <tr>
                                <th scope="row">Nome</th>
                                <td>${profile.nome}</td>
                            </tr>
                            <tr>
                                <th scope="row">Cognome</th>
                                <td>${profile.cognome}</td>
                            </tr>
                            <tr>
                                <th scope="row">Data di nascita</th>
                                <td>${profile.nascita}</td>
                            </tr>
                            <tr>
                                <th scope="row">Nazionalità</th>
                                <td>${profile.nazionalita}</td>
                            </tr>
                            <tr>
                                <th scope="row">Peso</th>
                                <td>${profile.peso}</td>
                            </tr>
                            <tr>
                                <th scope="row">Altezza</th>
                                <td>${profile.altezza}</td>
                            </tr>
                            <tr>
                                <th scope="row">Canzoni proprie</th>
                                <td>
                                    <audio controls preload="none" src="${profile.song}">
                                        Il tuo browser non supporta l'audio.
                                    </audio>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <h3 class="tecno text-aur mb-3">Record</h3>
            <table class="table table-dark table-striped align-middle">
                <tbody>
                    <tr>
                        <th scope="row">Incontri</th>
                        <td>${profile.incontri}</td>
                    </tr>
                    <tr>
                        <th scope="row">Vittorie a punti</th>
                        <td>${profile.vittoriePunti}</td>
                    </tr>
                    <tr>
                        <th scope="row">Vittorie per KO</th>
                        <td>${profile.vittorieKO}</td>
                    </tr>
                    <tr>
                        <th scope="row">Pareggi</th>
                        <td>${profile.pareggi}</td>
                    </tr>
                    <tr>
                        <th scope="row">Sconfitte a punti</th>
                        <td>${profile.sconfittePunti}</td>
                    </tr>
                    <tr>
                        <th scope="row">Sconfitte per KO</th>
                        <td>${profile.sconfitteKO}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function renderTraining() {
    const query = getTrainingQuery();
    const plan = trainingData[query.plan] ? query.plan : "mm";
    const training = trainingData[plan][query.id] || trainingData[plan]["training-1"];
    const title = document.getElementById("training-title");
    const subtitle = document.getElementById("training-subtitle");
    const container = document.getElementById("training-content");

    title.textContent = `${training.title} (${plan.toUpperCase()})`;
    subtitle.textContent = training.subtitle;
    container.innerHTML = training.exercises.map(buildExerciseTable).join("");
}

function formatElapsedTime(totalSeconds) {
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
}

document.addEventListener("DOMContentLoaded", () => {
    const hasTrainingPage = document.getElementById("training-title") && document.getElementById("training-content");
    const hasProfilePage = document.getElementById("profile-container");

    if (hasTrainingPage) {
        renderTraining();
    }

    if (hasProfilePage) {
        renderProfile();
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const backButton = document.getElementById("back-to-home");
    const modalElement = document.getElementById("leaveTrainingModal");
    const confirmLeaveButton = document.getElementById("confirmLeaveBtn");
    const timerElement = document.getElementById("training-timer");
    const timerModalElement = document.getElementById("timerModal");
    const timerModalDisplay = document.getElementById("timerModalDisplay");
    const timerModalControls = document.getElementById("timerModalControls");
    const toggleCountdownModeButton = document.getElementById("toggleCountdownModeBtn");
    const timerCountdownSection = document.getElementById("timerCountdownSection");
    const countdownMinutesInput = document.getElementById("countdownMinutes");
    const countdownSecondsInput = document.getElementById("countdownSeconds");
    const countdownStartButton = document.getElementById("countdownStartBtn");

    if (!backButton || !modalElement || !confirmLeaveButton) {
        return;
    }

    const modal = new bootstrap.Modal(modalElement);
    const timerModal = timerModalElement ? new bootstrap.Modal(timerModalElement) : null;
    let timerInterval = null;

    if (timerElement) {
        let elapsedSeconds = 0;
        timerElement.textContent = formatElapsedTime(elapsedSeconds);

        timerInterval = window.setInterval(() => {
            elapsedSeconds += 1;
            timerElement.textContent = formatElapsedTime(elapsedSeconds);
        }, 1000);
    }

    let stopwatchSeconds = 0;
    let stopwatchIntervalId = null;
    let stopwatchState = "idle";
    let countdownIntervalId = null;
    let countdownRemainingSeconds = 0;

    function clearStopwatchInterval() {
        if (stopwatchIntervalId) {
            window.clearInterval(stopwatchIntervalId);
            stopwatchIntervalId = null;
        }
    }

    function clearCountdownInterval() {
        if (countdownIntervalId) {
            window.clearInterval(countdownIntervalId);
            countdownIntervalId = null;
        }
    }

    function formatStopwatchTime(totalSeconds) {
        const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
        const seconds = String(totalSeconds % 60).padStart(2, "0");
        return `${minutes}:${seconds}`;
    }

    function renderStopwatchControls() {
        if (!timerModalControls) {
            return;
        }

        if (stopwatchState === "running") {
            timerModalControls.innerHTML = `
                <button type="button" class="btn btn-outline-danger btn-sm" id="stopwatchResetBtn">ELIMINA</button>
                <button type="button" class="btn btn-outline-warning btn-sm" id="stopwatchPauseBtn">FERMA</button>
            `;
        } else if (stopwatchState === "paused") {
            timerModalControls.innerHTML = `
                <button type="button" class="btn btn-outline-danger btn-sm" id="stopwatchResetBtn">ELIMINA</button>
                <button type="button" class="btn btn-warning btn-sm" id="stopwatchResumeBtn">RIPRENDI</button>
            `;
        } else {
            timerModalControls.innerHTML = `
                <button type="button" class="btn btn-warning" id="stopwatchStartBtn">AVVIA</button>
            `;
        }

        const startButton = document.getElementById("stopwatchStartBtn");
        const resetButton = document.getElementById("stopwatchResetBtn");
        const pauseButton = document.getElementById("stopwatchPauseBtn");
        const resumeButton = document.getElementById("stopwatchResumeBtn");

        if (startButton) {
            startButton.addEventListener("click", () => {
                stopwatchSeconds = 0;
                if (timerModalDisplay) {
                    timerModalDisplay.textContent = formatStopwatchTime(stopwatchSeconds);
                }
                stopwatchState = "running";
                clearStopwatchInterval();
                stopwatchIntervalId = window.setInterval(() => {
                    stopwatchSeconds += 1;
                    if (timerModalDisplay) {
                        timerModalDisplay.textContent = formatStopwatchTime(stopwatchSeconds);
                    }
                }, 1000);
                renderStopwatchControls();
            });
        }

        if (resetButton) {
            resetButton.addEventListener("click", () => {
                clearStopwatchInterval();
                stopwatchSeconds = 0;
                stopwatchState = "idle";
                if (timerModalDisplay) {
                    timerModalDisplay.textContent = formatStopwatchTime(stopwatchSeconds);
                }
                renderStopwatchControls();
            });
        }

        if (pauseButton) {
            pauseButton.addEventListener("click", () => {
                clearStopwatchInterval();
                stopwatchState = "paused";
                renderStopwatchControls();
            });
        }

        if (resumeButton) {
            resumeButton.addEventListener("click", () => {
                stopwatchState = "running";
                clearStopwatchInterval();
                stopwatchIntervalId = window.setInterval(() => {
                    stopwatchSeconds += 1;
                    if (timerModalDisplay) {
                        timerModalDisplay.textContent = formatStopwatchTime(stopwatchSeconds);
                    }
                }, 1000);
                renderStopwatchControls();
            });
        }
    }

    function resetTimerModal() {
        clearStopwatchInterval();
        clearCountdownInterval();
        stopwatchSeconds = 0;
        stopwatchState = "idle";
        countdownRemainingSeconds = 0;
        if (timerModalDisplay) {
            timerModalDisplay.textContent = formatStopwatchTime(stopwatchSeconds);
        }
        if (timerCountdownSection) {
            timerCountdownSection.classList.add("d-none");
        }
        if (toggleCountdownModeButton) {
            toggleCountdownModeButton.textContent = "CRONOMETRO";
        }
        renderStopwatchControls();
    }

    function startCountdownTimer() {
        const minutes = Number(countdownMinutesInput?.value || 0);
        const seconds = Number(countdownSecondsInput?.value || 0);
        countdownRemainingSeconds = minutes * 60 + seconds;

        if (countdownRemainingSeconds <= 0) {
            return;
        }

        clearCountdownInterval();
        if (timerModalDisplay) {
            timerModalDisplay.textContent = formatStopwatchTime(countdownRemainingSeconds);
        }

        countdownIntervalId = window.setInterval(() => {
            countdownRemainingSeconds -= 1;
            if (timerModalDisplay) {
                timerModalDisplay.textContent = formatStopwatchTime(countdownRemainingSeconds);
            }

            if (countdownRemainingSeconds <= 0) {
                clearCountdownInterval();
                playBell();
            }
        }, 1000);
    }

    if (toggleCountdownModeButton && timerCountdownSection) {
        toggleCountdownModeButton.addEventListener("click", () => {
            timerCountdownSection.classList.toggle("d-none");
            if (!timerCountdownSection.classList.contains("d-none")) {
                clearStopwatchInterval();
                stopwatchState = "idle";
                renderStopwatchControls();
            }
        });
    }

    if (countdownStartButton) {
        countdownStartButton.addEventListener("click", startCountdownTimer);
    }

    if (timerModalElement) {
        timerModalElement.addEventListener("hidden.bs.modal", () => {
            clearStopwatchInterval();
            clearCountdownInterval();
        });
        timerModalElement.addEventListener("shown.bs.modal", () => {
            resetTimerModal();
        });
    }

    backButton.addEventListener("click", (event) => {
        event.preventDefault();
        modal.show();
    });

    confirmLeaveButton.addEventListener("click", () => {
        if (timerInterval) {
            window.clearInterval(timerInterval);
        }
        window.location.href = "../index.html";
    });

    renderStopwatchControls();
});

document.addEventListener("click", (event) => {
    const timerButton = event.target.closest(".timer-btn");
    if (timerButton) {
        startCountdown(timerButton);
        return;
    }

    const recoveryButton = event.target.closest(".check-btn");
    if (recoveryButton) {
        toggleRecovery(recoveryButton);
    }
});
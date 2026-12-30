// DATOS DRIVERWIN · TEMPORADA 2026 

const PTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
const SPR = [8, 7, 6, 5, 4, 3, 2, 1];

const TEAMS = [
  { id: 'mercedes', name: 'Mercedes',         color: '#27F4D2' },
  { id: 'ferrari',  name: 'Ferrari',          color: '#E8002D' },
  { id: 'mclaren',  name: 'McLaren',          color: '#FF8000' },
  { id: 'redbull',  name: 'Red Bull Racing',  color: '#3671C6' },
  { id: 'rb',       name: 'Racing Bulls',     color: '#6692FF' },
  { id: 'alpine',   name: 'Alpine',           color: '#0093CC' },
  { id: 'haas',     name: 'Haas',             color: '#B6BABD' },
  { id: 'audi',     name: 'Audi',             color: '#52E252' },
  { id: 'williams', name: 'Williams',         color: '#64C4FF' },
  { id: 'aston',    name: 'Aston Martin',     color: '#229971' },
  { id: 'cadillac', name: 'Cadillac',         color: '#C9C9D1' }
];


const DRIVERS = [
  { id: 'antonelli', name: 'Andrea Kimi Antonelli', team: 'mercedes', basePts: 0 },
  { id: 'russell',   name: 'George Russell',        team: 'mercedes', basePts: 0 },
  { id: 'hamilton',  name: 'Lewis Hamilton',        team: 'ferrari',  basePts: 0 },
  { id: 'leclerc',   name: 'Charles Leclerc',       team: 'ferrari',  basePts: 0 },
  { id: 'norris',    name: 'Lando Norris',          team: 'mclaren',  basePts: 0 },
  { id: 'verstappen',name: 'Max Verstappen',        team: 'redbull',  basePts: 0 },
  { id: 'piastri',   name: 'Oscar Piastri',         team: 'mclaren',  basePts: 0 },
  { id: 'hadjar',    name: 'Isack Hadjar',          team: 'redbull',  basePts: 0 },
  { id: 'lawson',    name: 'Liam Lawson',           team: 'rb',       basePts: 0  },
  { id: 'lindblad',  name: 'Arvid Lindblad',        team: 'rb',       basePts: 0 },
  { id: 'gasly',     name: 'Pierre Gasly',          team: 'alpine',   basePts: 0  },
  { id: 'colapinto', name: 'Franco Colapinto',      team: 'alpine',   basePts: 0  },
  { id: 'bearman',   name: 'Oliver Bearman',        team: 'haas',     basePts: 0  },
  { id: 'camara',      name: 'Rafael Câmara',          team: 'haas',     basePts: 0   },
  { id: 'bortoleto', name: 'Gabriel Bortoleto',     team: 'audi',     basePts: 0  },
  { id: 'hulkenberg',name: 'Nico Hülkenberg',       team: 'audi',     basePts: 0   },
  { id: 'albon',     name: 'Alexander Albon',       team: 'williams', basePts: 0   },
  { id: 'sainz',     name: 'Carlos Sainz',          team: 'williams', basePts: 0   },
  { id: 'alonso',    name: 'Fernando Alonso',       team: 'aston',    basePts: 0   },
  { id: 'stroll',    name: 'Lance Stroll',          team: 'aston',    basePts: 0   },
  { id: 'bottas',    name: 'Valtteri Bottas',       team: 'cadillac', basePts: 0   },
  { id: 'perez',     name: 'Sergio Pérez',          team: 'cadillac', basePts: 0   }
];

const CALENDAR = [
  { r: 1,  id: 'bahrain',     name: 'GP de Baréin',               date: '12 - 14 Mar',    start: '2027-03-12', sprint: false, done: false, flag: '🇧🇭' },
  { r: 2,  id: 'saudi',       name: 'GP de Arabia Saudita',       date: '19 - 21 Mar',    start: '2027-03-19', sprint: false, done: false, flag: '🇸🇦' },
  { r: 3,  id: 'australia',   name: 'GP de Australia',            date: '02 - 04 Abr',    start: '2027-04-02', sprint: false, done: false, flag: '🇦🇺' },
  { r: 4,  id: 'japon',       name: 'GP de Japón',                date: '09 - 11 Abr',    start: '2027-04-09', sprint: false, done: false, flag: '🇯🇵' },
  { r: 5,  id: 'china',       name: 'GP de China',                date: '16 - 18 Abr',    start: '2027-04-16', sprint: false, done: false, flag: '🇨🇳' },
  { r: 6,  id: 'miami',       name: 'GP de Miami',                date: '30 Abr - 02 May', start: '2027-04-30', sprint: false, done: false, flag: '🇺🇸' },
  { r: 7,  id: 'canada',      name: 'GP de Canadá',               date: '21 - 23 May',    start: '2027-05-21', sprint: true,  done: false, flag: '🇨🇦' },
  { r: 8,  id: 'monaco',      name: 'GP de Mónaco',               date: '04 - 06 Jun',    start: '2027-06-04', sprint: true,  done: false, flag: '🇲🇨' },
  { r: 9,  id: 'portugal',    name: 'GP de Portugal',             date: '18 - 20 Jun',    start: '2027-06-18', sprint: false, done: false, flag: '🇵🇹' },
  { r: 10, id: 'silverstone', name: 'GP de Gran Bretaña',         date: '02 - 04 Jul',    start: '2027-07-02', sprint: true,  done: false, flag: '🇬🇧' },
  { r: 11, id: 'austria',     name: 'GP de Austria',              date: '09 - 11 Jul',    start: '2027-07-09', sprint: false, done: false, flag: '🇦🇹' },
  { r: 12, id: 'belgica',     name: 'GP de Bélgica',              date: '23 - 25 Jul',    start: '2027-07-23', sprint: false, done: false, flag: '🇧🇪' },
  { r: 13, id: 'hungria',     name: 'GP de Hungría',              date: '30 Jul - 01 Ago', start: '2027-07-30', sprint: false, done: false, flag: '🇭🇺' },
  { r: 14, id: 'monza',       name: 'GP de Italia',               date: '03 - 05 Sep',    start: '2027-09-03', sprint: true,  done: false, flag: '🇮🇹' },
  { r: 15, id: 'madrid',      name: 'GP de España',               date: '10 - 12 Sep',    start: '2027-09-10', sprint: false, done: false, flag: '🇪🇸' },
  { r: 16, id: 'azerbaiyan',  name: 'GP de Azerbaiyán',           date: '24 - 26 Sep',    start: '2027-09-24', sprint: false, done: false, flag: '🇦🇿' },
  { r: 17, id: 'turquia',     name: 'GP de Turquía',              date: '01 - 03 Oct',    start: '2027-10-01', sprint: false, done: false, flag: '🇹🇷' },
  { r: 18, id: 'singapur',    name: 'GP de Singapur',             date: '08 - 10 Oct',    start: '2027-10-08', sprint: false, done: false, flag: '🇸🇬' },
  { r: 19, id: 'usa',         name: 'GP de Estados Unidos',       date: '22 - 24 Oct',    start: '2027-10-22', sprint: false, done: false, flag: '🇺🇸' },
  { r: 20, id: 'mexico',      name: 'GP de México',               date: '29 - 31 Oct',    start: '2027-10-29', sprint: false, done: false, flag: '🇲🇽' },
  { r: 21, id: 'brasil',      name: 'GP de São Paulo',            date: '05 - 07 Nov',    start: '2027-11-05', sprint: true,  done: false, flag: '🇧🇷' },
  { r: 22, id: 'lasvegas',    name: 'GP de Las Vegas',            date: '18 - 20 Nov',    start: '2027-11-18', sprint: false, done: false, flag: '🇺🇸' },
  { r: 23, id: 'qatar',       name: 'GP de Catar',                date: '03 - 05 Dic',    start: '2027-12-03', sprint: true,  done: false, flag: '🇶🇦' },
  { r: 24, id: 'abudhabi',    name: 'GP de Abu Dabi',             date: '10 - 12 Dic',    start: '2027-12-10', sprint: false, done: false, flag: '🇦🇪' }
];
const SPELLS = [
    { name: "Attack", element: "phys", multiplier: 0.5 },
    { name: "Agi", element: "fire", multiplier: 1 },
    { name: "Bufu", element: "ice", multiplier: 1 },
    { name: "Zio", element: "elec", multiplier: 1 },
    { name: "Garu", element: "wind", multiplier: 1 },
    { name: "Strago", element: "strat", multiplier: 1 },
    { name: "Psi", element: "psych", multiplier: 1 },
    { name: "Menf", element: "mentagi", multiplier: 1 },
    { name: "Lucky Punch", element: "phys", multiplier: 0.8 },
    { name: "Assault Dive", element: "phys", multiplier: 1.5 },
    { name: "Rising Slash", element: "phys", multiplier: 0.5 },
    { name: "Hassou Tobi", element: "phys", multiplier: 0.5 },
    { name: "Inferno", element: "fire", multiplier: 1.2 }
]

const getRandomFloat = () => {
    return Math.random() * (1.1 - 0.9) + 0.9;
}

const baseDamage = (attack, defense, multiplier) => {
	return Math.max(1, Math.floor(((Math.pow(attack, 2)) / (0.9 * defense)) * multiplier));
}

const minDamage = (attack, defense, multiplier) => {
	return Math.max(1, Math.ceil(baseDamage(attack, defense, multiplier) * 0.9));
}

const maxDamage = (attack, defense, multiplier) => {
	return Math.max(1, Math.ceil(baseDamage(attack, defense, multiplier) * 1.1));
}

const damageRange = (attack, defense, multiplier) => {
    return [minDamage(attack, defense, multiplier), maxDamage(attack, defense, multiplier)];
}

const calcDamage = (attack, defense, multiplier) => {
    return Math.max(1, Math.ceil(baseDamage(attack, defense, multiplier) * getRandomFloat()));
}

const effectiveDamage = (attack, defense, multiplier) => {
    // crit or weakness
    return Math.ceil(calcDamage(attack, defense, multiplier) * 1.5);
}

const BUFF_MULTIPLIER = 1.3;
const NERF_MULTIPLIER = 0.8;

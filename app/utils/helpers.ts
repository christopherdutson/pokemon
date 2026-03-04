export function capitalize(str: string | undefined) {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
}

export function getAbilities(abilities: Abilities[]) {
    const abilities_list = abilities.map((ability) => capitalize(ability.ability.name));
    return abilities_list.join(", ")
}
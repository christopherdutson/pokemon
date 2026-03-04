export interface Pokemon {
    id: number;
    name: string;
    height: number;
    weight: number;
    abilities: Abilities[];
    sprites: {
        front_default: string;
        other: {
            home: {
                front_default: string;
            }
            showdown: {
                front_default: string;
            }
        }
    };
}

export interface Abilities {
    ability: {
        name: string;
    }
}
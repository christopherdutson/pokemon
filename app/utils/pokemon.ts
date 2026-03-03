export interface Pokemon {
    id: number;
    name: string;
    height: number;
    weight: number;
    abilities: {
        ability: {
            name: string;
        }
    }[];
    sprites: {
        front_default: string;
        other: {
            home: {
                front_default: string;
            }
        }
    };
}
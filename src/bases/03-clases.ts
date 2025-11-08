import axios from "axios"
import type { Move ,PokeapiResponse } from '../../interfaces/pokeapi-response.interface';



export class Pokemon {
    get imageUrl():string{
        return `https//pokemon.com/${this.id}.jpg`
    }

    public readonly id : number; //no permita modificar 
    public name: string ;

    constructor(id:number , name:string){
        this.id = id;
        this.name = name;


    }

    scream(){
        console.log(`${this.name.toUpperCase()}!!!`);
        
    }
    speak(){
        console.log(`${this.name} , ${this.name}`);
        
    }

    async getMoves() : Promise<Move[]> { //promesa
        //await , espera que la promesa se reseulva
        const {data}= await axios.get<PokeapiResponse>(`https://pokeapi.co/api/v2/pokemon/4`);


    console.log(data.moves);

    return data.moves;
    
    }
}

export const bulbasur = new Pokemon( 4 , "bulbasour")
// console.log(bulbasour.imageUrl);
// bulbasour.scream();
// bulbasour.speak();
// console.log(bulbasour.getMoves());

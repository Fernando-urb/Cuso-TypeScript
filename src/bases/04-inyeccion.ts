import type { Move, PokeapiResponse} from '../../interfaces/pokeapi-response.interface';
import { PokeApiAdapter, PokeApiFetchAdapter, type HttpAdapter } from "../api/pokeApi.adapter";



export class Pokemon {
    get imageUrl():string{
        return `https//pokemon.com/${this.id}.jpg`
    }

    public readonly id : number; //no permita modificar 
    public name: string ;
    private readonly http: HttpAdapter;


    constructor(id:number , name:string , http: HttpAdapter){
        this.id = id;
        this.name = name;
        this.http = http;


    }

    scream(){
        console.log(`${this.name.toUpperCase()}!!!`);
        
    }
    speak(){
        console.log(`${this.name} , ${this.name}`);
        
    }

    async getMoves() : Promise<Move[]> { //promesa
        //await , espera que la promesa se reseulva
        // const {data}= await axios.get<PokeapiResponse>(`https://pokeapi.co/api/v2/pokemon/4`);
            const data = await this.http.get<PokeapiResponse>(`https://pokeapi.co/api/v2/pokemon/4`);

    console.log(data.moves);
 
    return data.moves;
    
    }
}


const pokeApi = new PokeApiAdapter()
// const pokeApiFetch = new PokeApiFetchAdapter()
export const bulbasur = new Pokemon( 4 , "bulbasour", pokeApi)
bulbasur.getMoves();


class NewPokemon {
    public readonly id: number; //no permita modificar
  public name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

     scream(){
        console.log(`no quiero!!!`);
        
    }
    speak(){
        console.log(`no quiero hablar`);
        
    }

}



const MyDecorector=()=>{
    return(target :Function)=>{
        // console.log(target);
        return NewPokemon
        
    }
}

@MyDecorector()


export class Pokemon {
  public readonly id: number; //no permita modificar
  public name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

     scream(){
        console.log(`${this.name.toUpperCase()}!!!`);
        
    }
    speak(){
        console.log(`${this.name} , ${this.name}`);
        
    }
}

export const bulbasur = new Pokemon( 4 , "bulbasour")

bulbasur.scream()
bulbasur.speak()


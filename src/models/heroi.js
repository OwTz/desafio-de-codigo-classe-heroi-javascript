
export class heroi {

    constructor(nome,classe,idade){
        this.nome=nome;
        this.classe=classe;
        this.idade=idade
    }
    atacar(){
        switch(this.classe){
            case "mago":
                return this.formatarMensagem(this.classe,"magia");
            case "ninja":
                return this.formatarMensagem(this.classe,"usou shuriken");
            case "guerreiro ":
                return this.formatarMensagem(this.classe,"usou espada");
            case "monge":
                return this.formatarMensagem(this.classe,"usou artes marciais");
            default:
                return "se arrependeu e voltou atrás, por não conter uma habilidade  \n desistiu da batalha."
        }
      
    }
    formatarMensagem(classe,ataque){
          return `o ${classe} atacou usando ${ataque}`;
    }

}
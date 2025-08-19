function Nome(props){

    return(
        <div>
            <h1>Meu Perfil:</h1>
            <img src={props.foto} alt={props.nome} />
            <h2>Nome: {props.nome}</h2>
            <h2>Idade: {props.idade}</h2>
            <p>Signo: {props.signo}</p>
            <p>Profissão: {props.prof}</p>
            <p>Esporte favorito: {props.esportefav}</p>
            <p>Cor favorita: {props.corfav}</p>
            <p>Comida favorita: {props.comidafav}</p>
            <p>Altura: {props.altura}</p>
            <p>Cantor favorito: {props.cantorfav}</p>
            <p>Hobby: {props.hobby}</p>
        </div>
    )
}

export default Nome
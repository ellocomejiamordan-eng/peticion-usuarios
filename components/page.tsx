import { Suspense } from "react";

interface Jugador {
  id: number;
  img_src: string;
  name: string;
  number: string;
  position: string;
  stats: string;
  team_name: string;
  info: string;
}

interface Player {
    players: Jugador[];
}

function Jugadores ( {players}: Player){
    return (
        <div className="w-full flex flex-wrap justify-around pt-22.5">
            {players.map((jugador, id)=> {
                return(
                    <ul className="flex flex-col justify-around w-65 min-h-112.5 p-5 box-content bg-[#f5f5f5] rounded-tl-[147px] rounded-tr-[147px] rounded-bl-md rounded-br-md mt-7.5 mb-5 border-b-[7px] border-b-black shadow-[0px_0px_4px_1px_black]" key={id}>
                        <Suspense fallback={<h4>Cargando datos...</h4>}>
                            <img 
                            className="w-65 h-47.5 mask-b-from-75% mask-b-to-100%" 
                            src={jugador.img_src}
                            alt="NBA Player"
                            width={260}
                            height={190}
                            />
                       
                            <li className="font-500"><strong className="text-[#000000] font-normal">Player</strong>: {jugador.name}</li>
                            <li className="font-500">Position: {jugador.position}</li>
                            <li className="font-500">Stats: {jugador.stats}</li>
                            <li className="font-500">Number: {jugador.number}</li>
                            <li className="font-500">Position: {jugador.position}</li>
                            <li className="font-500">Team: {jugador.team_name}</li>
                            <li className="font-500">Information: {jugador.info}</li>
                        </Suspense>
                    </ul>
                )
            })}
        </div>
    )
}

export default Jugadores;
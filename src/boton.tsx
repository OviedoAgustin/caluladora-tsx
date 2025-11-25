interface BotonProps {
  children: React.ReactNode;
  onClick: () => void;
  // otras props...
}

export function Boton(props:BotonProps){

    return(
        <button onClick={props.onClick} className="boton">{props.children}</button>
    )
}
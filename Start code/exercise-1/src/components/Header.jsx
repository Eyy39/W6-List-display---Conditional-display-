import pnLogo from "../assets/pn-logo.png";
export default function Header(props){
    return(
        <header id="header">
            <img src={pnLogo} alt="PN Logo" />
            <h1>Students results for {props.batchName}</h1>
        </header>
    )
}
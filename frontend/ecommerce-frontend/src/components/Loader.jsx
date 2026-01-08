import "../css/Loader.css";

export default function Loader({ text = "Cargando..." }) {
  return <div className="loader">{text}</div>;
}

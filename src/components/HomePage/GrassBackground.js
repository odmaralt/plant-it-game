import backgroundImg from "../../assets/background.jpg";

const GrassBackground = () => (
    <div style={{
        position: "fixed", inset: 0, zIndex: 0,
        backgroundImage: `url(${backgroundImg})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
    }} />
);
export default GrassBackground